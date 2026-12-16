const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
const slot = process.env.NEXT_PUBLIC_ADSENSE_BLOG_SLOT?.trim();
export const publisher = /^ca-pub-\d{16}$/.test(client || '') ? client : null;
export const blogSlot = /^\d{10}$/.test(slot || '') ? slot : null;
