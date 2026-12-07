// Vercel gives every deployment its own hostname (blue-attend-<hash>-<team>.vercel.app),
// so pinning a fixed list of origins breaks login on any new deploy link. Allow the
// origins listed in CLIENT_URL (comma-separated) plus any *.vercel.app hostname.
const isVercelApp = (origin) => {
  try {
    const url = new URL(origin);
    return url.protocol === 'https:' && /\.vercel\.app$/i.test(url.hostname);
  } catch {
    return false;
  }
};

// Local Vite dev server, so a production CLIENT_URL does not break `npm run dev`.
const isLocal = (origin) => /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);

export const corsOrigins = () => {
  const list = (process.env.CLIENT_URL || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  // Unset locally: allow every origin, which is what development relies on.
  if (!list.length) return '*';

  return (origin, callback) => {
    if (!origin) return callback(null, true);
    callback(null, list.includes(origin) || isVercelApp(origin) || isLocal(origin));
  };
};
