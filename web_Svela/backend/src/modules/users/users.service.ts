import { ConflictException, Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';

import { toUserResponse } from './users.mapper';
import { UsersRepository } from './users.repository';

import type { PaginatedResult } from '../../prisma';
import type { CreateUser, PaginationQuery, UserResponse } from '@sandravela/contracts';

@Injectable()
export class UsersService {
  public constructor(private readonly usersRepository: UsersRepository) {}

  public async create(dto: CreateUser): Promise<UserResponse> {
    const email = dto.email.toLowerCase();
    const existing = await this.usersRepository.findByEmail(email);
    if (existing) {
      throw new ConflictException('Email is already registered');
    }
    const passwordHash = await argon2.hash(dto.password);
    const created = await this.usersRepository.create({
      email,
      passwordHash,
      role: dto.role,
    });
    return toUserResponse(created);
  }

  public async findAll(query: PaginationQuery): Promise<PaginatedResult<UserResponse>> {
    const result = await this.usersRepository.findManyPaginated({ query });
    return {
      items: result.items.map(toUserResponse),
      meta: result.meta,
    };
  }
}
