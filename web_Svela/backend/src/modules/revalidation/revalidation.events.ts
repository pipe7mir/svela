export const REVALIDATE_EVENT = 'content.revalidate';

export type RevalidateTag =
  | 'promotions'
  | 'services'
  | 'plans'
  | 'posts'
  | 'faqs'
  | 'settings'
  | 'home';

export interface RevalidateEventPayload {
  tag: RevalidateTag;
}
