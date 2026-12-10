export type AnalyticsEventName =
  | 'click_whatsapp'
  | 'click_agenda'
  | 'promo_view'
  | 'promo_click'
  | 'mood_select'
  | 'reading_click';

interface WindowWithGtag {
  gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
}

const viewedPromos = new Set<string>();
const lastClickAt = new Map<string, number>();
const CLICK_THROTTLE_MS = 2_000;

export function trackGaEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, unknown>,
): void {
  if (typeof window === 'undefined') {
    return;
  }
  const gtag = (window as unknown as WindowWithGtag).gtag;
  if (typeof gtag === 'function') {
    gtag('event', eventName, params);
  }
}

export function trackPromoBackend(
  apiUrl: string,
  promotionId: string,
  event: 'view' | 'click',
): void {
  if (event === 'view') {
    if (viewedPromos.has(promotionId)) {
      return;
    }
    viewedPromos.add(promotionId);
  } else {
    const now = Date.now();
    if (now - (lastClickAt.get(promotionId) ?? 0) < CLICK_THROTTLE_MS) {
      return;
    }
    lastClickAt.set(promotionId, now);
  }
  void fetch(`${apiUrl}/public/promotions/${promotionId}/track`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ event }),
    keepalive: true,
  }).catch(() => undefined);
}
