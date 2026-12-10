import { NotFoundException } from '@nestjs/common';

import { PromotionsService } from './promotions.service';

import type { PromotionsRepository } from './promotions.repository';

describe('PromotionsService', () => {
  const mockRepo = {
    findByIdWithRelations: jest.fn(),
    create: jest.fn(),
    syncServices: jest.fn(),
    update: jest.fn(),
  } as unknown as PromotionsRepository;

  const service = new PromotionsService(mockRepo);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('throws NotFoundException when duplicating missing promotion', async () => {
    (mockRepo.findByIdWithRelations as jest.Mock).mockResolvedValue(null);
    await expect(service.duplicate('missing-id')).rejects.toThrow(NotFoundException);
  });
});
