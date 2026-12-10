import { CustomDecorator, SetMetadata } from '@nestjs/common';

import type { RevalidateTag } from './revalidation.events';

export const REVALIDATE_TAG_KEY = 'revalidateTag';

export function RevalidateOnMutation(tag: RevalidateTag): CustomDecorator {
  return SetMetadata(REVALIDATE_TAG_KEY, tag);
}
