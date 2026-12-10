import { Injectable } from '@nestjs/common';
import { Prisma, User } from '@prisma/client';

import { BaseRepository, PrismaModelDelegate, PrismaService } from '../../prisma';

@Injectable()
export class UsersRepository extends BaseRepository<
  User,
  Prisma.UserCreateInput,
  Prisma.UserUpdateInput
> {
  public constructor(private readonly prisma: PrismaService) {
    super(
      prisma.user as unknown as PrismaModelDelegate<
        User,
        Prisma.UserCreateInput,
        Prisma.UserUpdateInput
      >,
    );
  }

  public async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: { email: email.toLowerCase(), deletedAt: null },
    });
  }
}
