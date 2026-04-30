export const artimeContactEndpoint =
  (process.env.NEXT_PUBLIC_CONTACT_URL && process.env.NEXT_PUBLIC_CONTACT_URL.trim()) ||
  '/api/contact';
