import type { User } from '@prisma/client';
import type { UserResponse } from '@sandravela/contracts';

export function toUserResponse(user: User): UserResponse {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}
