import { randomBytes } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { PrismaClient, UserRole } from '@prisma/client';
import * as argon2 from 'argon2';

interface TestUserSpec {
  role: UserRole;
  email: string;
  purpose: string;
  inactive?: boolean;
}

const TEST_USERS: readonly TestUserSpec[] = [
  { role: UserRole.ADMIN, email: 'admin@sandravela.test', purpose: 'Acceso total al panel' },
  { role: UserRole.EDITOR, email: 'editor@sandravela.test', purpose: 'Contenidos y promociones' },
  { role: UserRole.EDITOR, email: 'marketing@sandravela.test', purpose: 'Segundo editor' },
  {
    role: UserRole.EDITOR,
    email: 'inactivo@sandravela.test',
    purpose: 'Cuenta desactivada (login rechazado)',
    inactive: true,
  },
];

function generatePassword(): string {
  const fixed = process.env.SEED_PASSWORD;
  if (fixed && fixed.length >= 8) {
    return fixed;
  }
  return randomBytes(12).toString('base64url').slice(0, 16);
}

function writeCredentialsFile(rows: Array<{ role: string; email: string; password: string; purpose: string }>): void {
  const dir = resolve(process.cwd(), '../.local');
  mkdirSync(dir, { recursive: true });
  const lines = [
    '# Usuarios de prueba locales (.test)',
    '',
    '| Rol | Correo | Contraseña | Uso |',
    '| --- | --- | --- | --- |',
    ...rows.map((r) => `| ${r.role} | \`${r.email}\` | \`${r.password}\` | ${r.purpose} |`),
    '',
  ];
  writeFileSync(resolve(dir, 'test-users.md'), lines.join('\n'), 'utf8');
}

export async function seedUsers(prisma: PrismaClient): Promise<void> {
  const outputRows: Array<{ role: string; email: string; password: string; purpose: string }> = [];

  for (const spec of TEST_USERS) {
    const password = generatePassword();
    const passwordHash = await argon2.hash(password);
    await prisma.user.upsert({
      where: { email: spec.email },
      update: {
        passwordHash,
        role: spec.role,
        deletedAt: spec.inactive ? new Date() : null,
      },
      create: {
        email: spec.email,
        passwordHash,
        role: spec.role,
        deletedAt: spec.inactive ? new Date() : null,
      },
    });
    outputRows.push({
      role: spec.inactive ? 'INACTIVO' : spec.role,
      email: spec.email,
      password,
      purpose: spec.purpose,
    });
  }

  writeCredentialsFile(outputRows);
}
