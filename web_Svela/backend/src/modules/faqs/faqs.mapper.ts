import type { Faq as PrismaFaq } from '@prisma/client';
import type { Faq } from '@sandravela/contracts';

export function toFaqContract(entity: PrismaFaq): Faq {
  return {
    id: entity.id,
    question: entity.question,
    answer: entity.answer,
    ...(entity.category !== null ? { category: entity.category } : {}),
    order: entity.order,
    isPublished: entity.isPublished,
  };
}
