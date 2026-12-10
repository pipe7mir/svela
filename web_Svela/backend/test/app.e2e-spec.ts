process.env.DATABASE_URL = 'postgresql://user:pass@localhost:5432/db';
process.env.JWT_ACCESS_SECRET = 'test-access-secret-minimum-32-chars';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret-minimum-32-chars';

import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as argon2 from 'argon2';
import request from 'supertest';

import { AppModule } from '../src/app.module';
import { setupSecurity } from '../src/config';
import { PrismaService } from '../src/prisma';

function createMockPrisma(passwordHash: string) {
  const adminUser = {
    id: '11111111-1111-4111-8111-111111111111',
    email: 'admin@sandravela.co',
    passwordHash,
    role: 'ADMIN' as const,
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
  };
  const refreshTokens: Array<{
    id: string;
    tokenHash: string;
    userId: string;
    expiresAt: Date;
    revokedAt: Date | null;
    deletedAt: Date | null;
  }> = [];
  const promotions = [
    {
      id: '22222222-2222-4222-8222-222222222222',
      title: 'Sesión inicial 20% OFF',
      description: 'Descuento primera valoración',
      type: 'percentage' as const,
      value: 20,
      startsAt: new Date('2025-01-01T00:00:00.000Z'),
      endsAt: new Date('2028-12-31T23:59:59.000Z'),
      maxUses: 50,
      code: 'BIENVENIDA',
      placements: ['hero' as const],
      image: null,
      ctaLabel: 'Agendar',
      ctaTarget: 'whatsapp' as const,
      status: 'active' as const,
      services: [],
      _count: { uses: 0 },
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    },
  ];

  return {
    $connect: jest.fn().mockResolvedValue(undefined),
    $disconnect: jest.fn().mockResolvedValue(undefined),
    user: {
      findFirst: jest.fn(({ where }: { where: { email?: string; id?: string } }) => {
        if (where.email === adminUser.email || where.id === adminUser.id) {
          return Promise.resolve(adminUser);
        }
        return Promise.resolve(null);
      }),
    },
    refreshToken: {
      create: jest.fn(({ data }: { data: { userId: string; tokenHash: string; expiresAt: Date } }) => {
        const record = { id: 'rt-1', ...data, revokedAt: null, deletedAt: null };
        refreshTokens.push(record);
        return Promise.resolve(record);
      }),
      findFirst: jest.fn(({ where }: { where: { tokenHash: string } }) => {
        const found = refreshTokens.find((t) => t.tokenHash === where.tokenHash && !t.revokedAt);
        return Promise.resolve(found ? { ...found, user: adminUser } : null);
      }),
      update: jest.fn(({ where }: { where: { id: string } }) => {
        const found = refreshTokens.find((t) => t.id === where.id);
        if (found) found.revokedAt = new Date();
        return Promise.resolve(found);
      }),
      updateMany: jest.fn().mockResolvedValue({ count: 1 }),
    },
    promotion: {
      findMany: jest.fn().mockResolvedValue(promotions),
      findFirst: jest.fn().mockResolvedValue(promotions[0]),
      create: jest.fn(({ data }: { data: Record<string, unknown> }) =>
        Promise.resolve({ ...promotions[0], ...data, id: '33333333-3333-4333-8333-333333333333' }),
      ),
      update: jest.fn(({ data }: { data: Record<string, unknown> }) =>
        Promise.resolve({ ...promotions[0], ...data }),
      ),
    },
    promotionService: {
      deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
      createMany: jest.fn().mockResolvedValue({ count: 0 }),
    },
    lead: {
      create: jest.fn(),
    },
  };
}

describe('API E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const passwordHash = await argon2.hash('Admin1234!');
    const mockPrisma = createMockPrisma(passwordHash);

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(mockPrisma)
      .compile();

    app = moduleRef.createNestApplication();
    setupSecurity(app);
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('POST /auth/login and POST /auth/refresh rotate tokens', async () => {
    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@sandravela.co', password: 'Admin1234!' })
      .expect(200);

    expect(loginRes.body.accessToken).toBeDefined();
    const cookies = loginRes.headers['set-cookie'] as string[];
    expect(cookies.some((c) => c.startsWith('refresh_token='))).toBe(true);

    const refreshRes = await request(app.getHttpServer())
      .post('/auth/refresh')
      .set('Cookie', cookies)
      .expect(200);

    expect(refreshRes.body.accessToken).toBeDefined();
  });

  it('GET /public/promotions/active?placement=hero returns active promotions', async () => {
    const res = await request(app.getHttpServer())
      .get('/public/promotions/active?placement=hero')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].title).toBe('Sesión inicial 20% OFF');
  });

  it('POST /admin/promotions requires auth and allows ADMIN', async () => {
    await request(app.getHttpServer()).post('/admin/promotions').send({}).expect(401);

    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@sandravela.co', password: 'Admin1234!' })
      .expect(200);

    await request(app.getHttpServer())
      .post('/admin/promotions')
      .set('Authorization', `Bearer ${String(loginRes.body.accessToken)}`)
      .send({
        title: 'Nueva promo',
        description: 'Descripción válida',
        type: 'percentage',
        value: 15,
        startsAt: '2026-01-01T00:00:00.000Z',
        endsAt: '2026-12-31T00:00:00.000Z',
        placements: ['hero'],
        ctaLabel: 'Reservar',
        ctaTarget: 'booking',
      })
      .expect(201);
  });

  it('POST /public/leads rejects when dataConsent is not true', async () => {
    await request(app.getHttpServer())
      .post('/public/leads')
      .send({
        name: 'Paciente Test',
        contact: '3001234567',
        message: 'Quiero agendar una cita',
        dataConsent: false,
      })
      .expect(400);
  });
});
