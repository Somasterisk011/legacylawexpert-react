export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website?: string;
  turnstileToken?: string;
}
