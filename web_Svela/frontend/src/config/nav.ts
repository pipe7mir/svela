export interface NavItem {
  label: string;
  href: string;
}

/** Navegación pública reducida: máximo 3 opciones. */
export const PUBLIC_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Servicios', href: '/#agenda' },
  { label: 'Sobre mí', href: '/#sobre-mi' },
  { label: 'Planes', href: '/planes' },
] as const;

/** Submenú de "Servicios": cada opción abre el flujo de reserva con el servicio ya elegido. */
export const SERVICE_SUBMENU: readonly NavItem[] = [
  { label: 'Terapia individual', href: '/?servicio=individual#agenda' },
  { label: 'Terapia de pareja', href: '/?servicio=pareja#agenda' },
  { label: 'Talleres', href: '/?servicio=talleres#agenda' },
] as const;

export const SERVICES_DROPDOWN_ITEMS: readonly NavItem[] = [
  { label: 'Terapia Individual', href: '/#servicios' },
  { label: 'Terapia de Pareja', href: '/#servicios' },
  { label: 'Talleres', href: '/#servicios' },
] as const;

export const BOOKING_ANCHOR = '/#agenda';
export const ADMIN_HREF = '/admin';

export const LEGAL_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Política de privacidad', href: '/legal/privacidad' },
  { label: 'Términos de uso', href: '/legal/terminos' },
  { label: 'Consentimiento informado', href: '/legal/consentimiento' },
] as const;

export const ADMIN_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Promociones', href: '/admin/promociones' },
  { label: 'Servicios', href: '/admin/servicios' },
  { label: 'Planes', href: '/admin/planes' },
  { label: 'Testimonios', href: '/admin/testimonios' },
  { label: 'Blog', href: '/admin/blog' },
  { label: 'Preguntas', href: '/admin/preguntas' },
  { label: 'Medios', href: '/admin/medios' },
  { label: 'Contactos', href: '/admin/contactos' },
  { label: 'Usuarios', href: '/admin/usuarios' },
  { label: 'Ajustes', href: '/admin/ajustes' },
] as const;
