import { z } from 'zod';

export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MIN_SLUG_LENGTH = 2;
export const MAX_SLUG_LENGTH = 120;

export const SlugSchema = z
  .string()
  .min(MIN_SLUG_LENGTH)
  .max(MAX_SLUG_LENGTH)
  .regex(SLUG_REGEX, 'Slug must be lowercase alphanumeric with hyphens');

export type Slug = z.infer<typeof SlugSchema>;
