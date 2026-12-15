// Cloudflare Worker for cookoutmilkshakereviews.com.
// Static files are served straight from dist/. This script only answers /hits.svg,
// the footer hit counter, which keeps its count in a Durable Object.
import { DurableObject } from 'cloudflare:workers';

export class HitCounter extends DurableObject {
  async hit() {
    const count = ((await this.ctx.storage.get('count')) || 0) + 1;
    await this.ctx.storage.put('count', count);
    return count;
  }
}

function counterSvg(n) {
  const digits = String(n).padStart(9, '0');
  const w = digits.length * 10 + 10;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="18" viewBox="0 0 ${w} 18" role="img" aria-label="${n} visits">
<rect width="${w}" height="18" fill="#000"/>
<text x="${w / 2}" y="13.5" fill="#fff" font-family="Courier New, Courier, monospace" font-size="14" font-weight="bold" text-anchor="middle" letter-spacing="1">${digits}</text>
</svg>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/hits.svg') {
      const stub = env.HIT_COUNTER.get(env.HIT_COUNTER.idFromName('site'));
      const count = (await stub.hit()) + (Number(env.COUNTER_START) || 0);
      return new Response(counterSvg(count), {
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
