/**
 * The one way leads leave the site (booking, quote, CV request). Posts JSON
 * to Formspree; never throws.
 *
 * Security: only an `https://formspree.io/f/<id>` endpoint is accepted, so a
 * bad env var can't redirect leads elsewhere (CSP connect-src agrees).
 */
const RAW = import.meta.env.VITE_FORMSPREE_ENDPOINT;
const ENDPOINT_RE = /^https:\/\/formspree\.io\/f\/[\w-]+$/;

/** @param {string | undefined} url */
export const isValidEndpoint = (url) => typeof url === 'string' && ENDPOINT_RE.test(url);

export const FORMSPREE_ENDPOINT = isValidEndpoint(RAW) ? RAW : undefined;

/**
 * @param {Record<string, unknown>} payload
 * @param {string} tag used in the dev log, e.g. 'CvRequest'
 * @returns {Promise<'sent' | 'skipped' | 'failed'>} `skipped`: dev without an
 *   endpoint (the flow continues); `failed`: show the send-it-yourself route.
 */
export async function sendLead(payload, tag) {
  if (!FORMSPREE_ENDPOINT) {
    if (import.meta.env.DEV) {
      console.info(`[${tag}] No Formspree endpoint in dev: skipping the POST.`);
      return 'skipped';
    }
    return 'failed';
  }
  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...payload, _gotcha: '' }),
    });
    return res.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
