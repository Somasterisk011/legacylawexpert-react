import type { ContactFormData } from "../types/form_validation";

const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

export async function sendToGoogleSheet(data: ContactFormData) {
  const response = await fetch(SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}
