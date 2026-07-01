import { siteConfig } from './site-config';

export function buildWhatsAppLink(message: string, phone: string = siteConfig.contact.whatsappNumber): string {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
