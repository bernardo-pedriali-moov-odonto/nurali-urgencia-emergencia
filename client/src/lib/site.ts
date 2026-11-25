import { siteConfig } from "@/config/siteConfig";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, string>>;
  }
}

export function whatsappUrl(message: string = siteConfig.whatsappMessages.default) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function trackEvent(event: string, details: Record<string, string>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...details });
}

export function isPlaceholder(value: string) {
  return value.startsWith("[PLACEHOLDER:");
}
