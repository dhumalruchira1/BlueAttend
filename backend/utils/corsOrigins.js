// CLIENT_URL accepts a single origin or a comma-separated list, e.g. the
// production domain plus a Vercel preview alias. Falls back to any origin
// when it is unset, which is what local development relies on.
export const corsOrigins = () => {
  const list = (process.env.CLIENT_URL || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return list.length ? list : '*';
};
