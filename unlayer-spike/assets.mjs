// The approved email image library: R2 `hsc-media-origin`, served by the `hsc-media-delivery`
// Worker at assets.hairsolutions.co. Decided as the email image host 2026-09-05 (#134).
//
// Only approved assets are offered. The editor cannot upload, and Unlayer storage is
// deliberately unconfigured, so there is no route by which an unapproved image reaches an
// email through this spike.
import { loadEnv } from './env.mjs';

const BUCKET = 'hsc-media-origin';
const PUBLIC_BASE = 'https://assets.hairsolutions.co/v1/public/';

// BUILD-LEDGER.md: "Email images want <=200 KB." Four launch-day PNGs are 0.65-2.2 MB and one
// timed out mid-transfer at 12s during the original migration. Surface the weight rather than
// letting someone drop a 2 MB hero into a cart-recovery email.
const EMAIL_SAFE_BYTES = 200 * 1024;

let cachedAccount = null;

async function accountId(token) {
  if (cachedAccount) return cachedAccount;
  const res = await fetch('https://api.cloudflare.com/client/v4/accounts', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const body = await res.json();
  if (!body?.success || !body.result?.length) throw new Error('Cloudflare account is unavailable');
  cachedAccount = body.result[0].id;
  return cachedAccount;
}

export async function listApprovedAssets() {
  const { CLOUDFLARE_MASTER_TOKEN: token } = loadEnv(['CLOUDFLARE_MASTER_TOKEN']);
  if (!token) throw new Error('CLOUDFLARE_MASTER_TOKEN is not available');

  const account = await accountId(token);
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${account}/r2/buckets/${BUCKET}/objects?per_page=1000`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  const body = await res.json();
  if (!body?.success) throw new Error('R2 listing failed');

  return body.result
    // The key contract is approved/<category>/<slug>/<sha256>.<ext>; anything else is not an
    // approved asset and is not offered.
    .filter(object => /^approved\/[^/]+\/[^/]+\/[0-9a-f]{64}\.[a-z0-9]+$/i.test(object.key))
    .map(object => {
      const [, category, slug] = object.key.split('/');
      return {
        key: object.key,
        // Raw /v1/public/ only — never ?variant=, which emits AVIF that many email clients
        // cannot render (BUILD-LEDGER standing rule).
        url: PUBLIC_BASE + object.key,
        category,
        slug,
        bytes: object.size,
        kb: Math.round(object.size / 1024),
        emailSafe: object.size <= EMAIL_SAFE_BYTES,
      };
    })
    .sort((a, b) =>
      a.category.localeCompare(b.category) || a.slug.localeCompare(b.slug) || a.bytes - b.bytes);
}

/** Every <img src> in a design, with the content it belongs to, so one can be swapped. */
export function imagesInDesign(design) {
  const found = [];
  for (const row of design?.body?.rows ?? []) {
    for (const column of row.columns ?? []) {
      for (const content of column.contents ?? []) {
        const html = content?.values?.html;
        if (typeof html !== 'string') continue;
        for (const match of html.matchAll(/<img\b[^>]*\bsrc\s*=\s*"([^"]+)"/gi)) {
          found.push({ contentId: content.id, src: match[1] });
        }
      }
    }
  }
  return found;
}

/** Replace one image URL inside one content block. Returns the number of substitutions. */
export function swapImage(design, { contentId, from, to }) {
  let changed = 0;
  for (const row of design?.body?.rows ?? []) {
    for (const column of row.columns ?? []) {
      for (const content of column.contents ?? []) {
        if (content.id !== contentId || typeof content?.values?.html !== 'string') continue;
        const before = content.values.html;
        content.values.html = before.split(from).join(to);
        if (content.values.html !== before) changed += 1;
      }
    }
  }
  return changed;
}
