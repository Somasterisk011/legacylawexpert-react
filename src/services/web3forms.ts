import type { ContactFormData } from "../types/form_validation";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export async function sendToWeb3Forms(data: ContactFormData) {
  const formData = new FormData();

  formData.append("access_key", ACCESS_KEY);

  formData.append("name", data.fullName);
  formData.append("email", data.email);
  formData.append("phone", data.phone);
  formData.append("subject", data.subject);
  formData.append("message", data.message);

  // Optional
  formData.append("from_name", "Legacy Law Expert");
  formData.append("replyto", data.email);

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
  });

  return response.json();
}
