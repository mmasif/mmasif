// Contact details are NOT stored in the code (this repo is public).
// They are loaded at runtime from /contact.json, which lives only on the web server and on your
// computer (apps/shell/public/contact.json, ignored by git). See contact.example.json for the format.
export interface ContactInfo { email: string; phone: string; phoneHref: string; resume: string; linkedin: string; }

export const CONTACT_URL = '/contact.json';

export const EMPTY_CONTACT: ContactInfo = { email: '', phone: '', phoneHref: '', resume: '', linkedin: '' };
