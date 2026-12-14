import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';

const readPublicFile = (name: string) => readFileSync(join(process.cwd(), 'public', name), 'utf8');

const headerRules = () => {
  const rules = new Map<string, Record<string, string>>();
  let current: Record<string, string> | undefined;

  for (const line of readPublicFile('_headers').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      current = {};
      rules.set(line.trim(), current);
      continue;
    }
    const separator = line.indexOf(':');
    if (current) current[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
  }

  return rules;
};

describe('cloudflare pages redirects', () => {
  it('sends the root to the default French locale and defines no other redirect', () => {
    const rules = readPublicFile('_redirects').trim().split('\n');

    expect(rules).toEqual(['/ /fr/ 301']);
  });
});

describe('cloudflare pages headers', () => {
  it('applies the security headers to every route', () => {
    expect(headerRules().get('/*')).toEqual({
      'Content-Security-Policy':
        "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://static.cloudflareinsights.com; frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
      'Permissions-Policy': 'camera=(), geolocation=(), microphone=()',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY'
    });
  });

  it('caches only the hashed Next.js build assets as immutable', () => {
    const immutable = [...headerRules()].filter(([, headers]) =>
      headers['Cache-Control']?.includes('immutable')
    );

    expect(immutable.map(([path]) => path)).toEqual(['/_next/static/*']);
  });
});
