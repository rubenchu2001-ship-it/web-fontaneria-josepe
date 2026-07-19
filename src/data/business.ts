/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const BUSINESS = {
  name: "Fontanería Josepe",
  legalName: "Fontanería Josepe",
  tagline: "Fontaneros profesionales en el centro de Madrid",
  owner: "José Pedro Fernández",
  phoneMobile: "607696133",
  phoneMobileDisplay: "607 696 133",
  phoneLandline: "915061951",
  phoneLandlineDisplay: "91 506 19 51",
  whatsappNumber: "34607696133",
  address: {
    street: "Calle de la Torrecilla del Leal, 2",
    locality: "Centro, Lavapiés",
    postalCode: "28012",
    city: "Madrid",
    country: "ES",
  },
  geo: {
    lat: 40.410313,
    lng: -3.701115,
  },
  hours: {
    weekdays: "9:00 – 18:00",
    weekdaysLabel: "Lunes a Viernes",
    emergency: "Urgencias 24h todos los días",
  },
  // TODO: sustituir por las URLs reales de los perfiles en cuanto se creen.
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}&text=${encodeURIComponent(message)}`;
}
