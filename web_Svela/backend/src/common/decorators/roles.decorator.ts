import { CustomDecorator, SetMetadata } from '@nestjs/common';

import type { UserRole } from '@sandravela/contracts';

export const ROLES_KEY = 'roles';

export function Roles(...roles: UserRole[]): CustomDecorator {
  return SetMetadata(ROLES_KEY, roles);
}
