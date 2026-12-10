import { Injectable } from '@nestjs/common';
import { Prisma, Testimonial } from '@prisma/client';

import { BaseRepository, PrismaModelDelegate, PrismaService } from '../../prisma';

@Injectable()
export class TestimonialsRepository extends BaseRepository<
  Testimonial,
  Prisma.TestimonialCreateInput,
  Prisma.TestimonialUpdateInput
> {
  public constructor(private readonly prisma: PrismaService) {
    super(
      prisma.testimonial as unknown as PrismaModelDelegate<
        Testimonial,
        Prisma.TestimonialCreateInput,
        Prisma.TestimonialUpdateInput
      >,
    );
  }

  public async findPublished(): Promise<Testimonial[]> {
    return this.prisma.testimonial.findMany({
      where: { deletedAt: null, isPublished: true, consentGiven: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
