/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export const isEmailConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

export async function sendLeadEmail(params: Record<string, string>): Promise<void> {
  if (!isEmailConfigured) {
    throw new Error(
      "EmailJS no está configurado. Añade VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID y VITE_EMAILJS_PUBLIC_KEY en .env.local."
    );
  }
  await emailjs.send(SERVICE_ID as string, TEMPLATE_ID as string, params, {
    publicKey: PUBLIC_KEY as string,
  });
}
