/**
 * Resolves an uploaded file path to a URL the browser can actually fetch.
 *
 * The API stores avatars and logos as root-relative paths like
 * `/uploads/logos/studio-123.jpg`. Those only resolve against the web app's
 * own origin, which serves no such files in production - gettask.me asked
 * itself for an image that lives on api.gettask.me, and every avatar and
 * studio logo came out broken. The dev proxy rewrite hid it locally.
 */
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

/** API base with the trailing `/api` removed - static files sit next to it. */
const MEDIA_BASE = API_BASE.replace(/\/api\/?$/, '');

export function mediaUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  // Already absolute (http(s):// or a data: URI from a local file preview).
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return `${MEDIA_BASE}${path.startsWith('/') ? '' : '/'}${path}`;
}
