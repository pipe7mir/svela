import { SITE_CONFIG } from '@/config';

export function buildWhatsappUrl(phone: string, message?: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const text = encodeURIComponent(message ?? SITE_CONFIG.defaultWhatsappMessage);
  if (!cleanPhone) {
    return '/contacto';
  }
  return `https://wa.me/${cleanPhone}?text=${text}`;
}
