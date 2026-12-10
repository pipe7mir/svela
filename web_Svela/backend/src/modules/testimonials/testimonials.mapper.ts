import type { Testimonial as PrismaTestimonial } from '@prisma/client';
import type { Testimonial } from '@sandravela/contracts';

export function toTestimonialContract(entity: PrismaTestimonial): Testimonial {
  return {
    id: entity.id,
    authorName: entity.authorName,
    ...(entity.authorRole !== null ? { authorRole: entity.authorRole } : {}),
    content: entity.content,
    rating: entity.rating,
    ...(entity.serviceId !== null ? { serviceId: entity.serviceId } : {}),
    consentGiven: true,
    isPublished: entity.isPublished,
    createdAt: entity.createdAt,
  };
}
