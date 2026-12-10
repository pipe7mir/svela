import { z } from 'zod';

export const UserRoleSchema = z.enum(['ADMIN', 'EDITOR']);

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export const CreateUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
  role: UserRoleSchema.default('EDITOR'),
});

export const UserResponseSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: UserRoleSchema,
  createdAt: z.coerce.date(),
});

export const AuthTokensSchema = z.object({
  accessToken: z.string(),
  user: UserResponseSchema,
});

export type UserRole = z.infer<typeof UserRoleSchema>;
export type LoginDto = z.infer<typeof LoginSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UserResponse = z.infer<typeof UserResponseSchema>;
export type AuthTokens = z.infer<typeof AuthTokensSchema>;
