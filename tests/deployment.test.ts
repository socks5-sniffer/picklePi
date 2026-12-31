import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const rootFile = (relativePath: string) =>
  new URL(`../${relativePath}`, import.meta.url);

interface VercelHeader {
  key: string;
  value: string;
}

interface VercelHeaderRule {
  source: string;
  headers: VercelHeader[];
}

interface VercelConfig {
  framework?: string;
  buildCommand?: string;
  outputDirectory?: string;
  headers?: VercelHeaderRule[];
}

test("vercel.json defines all production security headers and immutable asset caching", () => {
  const config = JSON.parse(
    readFileSync(rootFile("vercel.json"), "utf8"),
  ) as VercelConfig;

  assert.equal(config.framework, "vite");
  assert.equal(config.outputDirectory, "dist");
  assert.ok(Array.isArray(config.headers), "vercel.json must define headers");

  const globalRule = config.headers.find((rule) => rule.source === "/(.*)");
  assert.ok(globalRule, "Missing global /(.*) header rule");

  const globalHeaders = new Map(
    globalRule.headers.map((header) => [header.key, header.value]),
  );

  assert.equal(globalHeaders.get("X-Content-Type-Options"), "nosniff");
  assert.equal(globalHeaders.get("X-Frame-Options"), "DENY");
  assert.equal(
    globalHeaders.get("Referrer-Policy"),
    "strict-origin-when-cross-origin",
  );
  assert.equal(
    globalHeaders.get("Permissions-Policy"),
    "camera=(), microphone=(), geolocation=()",
  );
  assert.match(
    globalHeaders.get("Strict-Transport-Security") ?? "",
    /^max-age=31536000; includeSubDomains$/,
  );
  assert.ok(
    globalHeaders.get("Content-Security-Policy")?.includes("script-src 'self'"),
    "Production CSP must enforce script-src 'self'",
  );

  const assetsRule = config.headers.find(
    (rule) => rule.source === "/assets/(.*)",
  );
  assert.ok(assetsRule, "Missing /assets/(.*) cache header rule");
  const assetsCache = assetsRule.headers.find(
    (header) => header.key === "Cache-Control",
  )?.value;
  assert.equal(assetsCache, "public, max-age=31536000, immutable");

  const kitRule = config.headers.find((rule) => rule.source === "/kit/(.*)");
  assert.ok(kitRule, "Missing /kit/(.*) cache header rule");
  const kitCache = kitRule.headers.find(
    (header) => header.key === "Cache-Control",
  )?.value;
  assert.equal(kitCache, "public, max-age=604800, stale-while-revalidate=86400");
});

test("vercel.json CSP stays byte-identical to PROD_CSP in vite.config.ts and public/_headers is not exposed", () => {
  const config = JSON.parse(
    readFileSync(rootFile("vercel.json"), "utf8"),
  ) as VercelConfig;
  const globalRule = config.headers?.find((rule) => rule.source === "/(.*)");
  const vercelCsp = globalRule?.headers.find(
    (header) => header.key === "Content-Security-Policy",
  )?.value;

  const viteConfig = readFileSync(rootFile("vite.config.ts"), "utf8");
  assert.equal(
    viteConfig.charCodeAt(0) === 0xfeff,
    false,
    "vite.config.ts should not start with a UTF-8 BOM",
  );
  const match = viteConfig.match(/const PROD_CSP = \[([\s\S]*?)\]\.join\('; '\);/);
  assert.ok(match, "Could not find PROD_CSP array in vite.config.ts");

  const directives = Array.from(match[1].matchAll(/"([^"]+)"/g), (m) => m[1]);
  const viteProdCsp = directives.join("; ");

  assert.equal(
    vercelCsp,
    viteProdCsp,
    "vercel.json Content-Security-Policy must match PROD_CSP in vite.config.ts",
  );
  assert.equal(
    existsSync(rootFile("public/_headers")),
    false,
    "public/_headers is ignored by Vercel and should not be publicly served at /_headers",
  );
});

test("security.txt directs reports to private advisories, has a canonical URL, and is not expired", () => {
  const securityTxt = readFileSync(
    rootFile("public/.well-known/security.txt"),
    "utf8",
  );

  assert.match(
    securityTxt,
    /^Contact: https:\/\/github\.com\/socks5-sniffer\/picklePi\/security\/advisories\/new$/m,
  );
  assert.doesNotMatch(
    securityTxt,
    /\/issues\b/,
    "security.txt must not point vulnerability reports to public GitHub issues",
  );
  assert.match(
    securityTxt,
    /^Canonical: https:\/\/picklepi\.vercel\.app\/\.well-known\/security\.txt$/m,
  );

  const expiresMatch = securityTxt.match(/^Expires: (.+)$/m);
  assert.ok(expiresMatch, "security.txt must include an Expires header");
  const expiresAt = Date.parse(expiresMatch[1].trim());
  assert.ok(
    Number.isFinite(expiresAt) && expiresAt > Date.now(),
    "security.txt Expires timestamp must be in the future",
  );
});

test("index.html and public SEO assets are valid and consistent", () => {
  const html = readFileSync(rootFile("index.html"), "utf8");

  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/picklepi\.vercel\.app\/" \/>/,
  );
  assert.match(
    html,
    /<link rel="icon" type="image\/svg\+xml" href="\/favicon\.svg" \/>/,
  );
  assert.match(
    html,
    /<link rel="manifest" href="\/site\.webmanifest" \/>/,
  );
  assert.match(html, /property="og:url" content="https:\/\/picklepi\.vercel\.app\/"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);

  const ldJsonMatch = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(ldJsonMatch, "index.html must include JSON-LD structured data");
  const ldJson = JSON.parse(ldJsonMatch[1]) as {
    "@context"?: string;
    "@type"?: string;
    url?: string;
  };
  assert.equal(ldJson["@context"], "https://schema.org");
  assert.equal(ldJson["@type"], "WebApplication");
  assert.equal(ldJson.url, "https://picklepi.vercel.app/");

  const robots = readFileSync(rootFile("public/robots.txt"), "utf8");
  assert.match(robots, /Sitemap: https:\/\/picklepi\.vercel\.app\/sitemap\.xml/);

  const sitemap = readFileSync(rootFile("public/sitemap.xml"), "utf8");
  assert.match(sitemap, /<loc>https:\/\/picklepi\.vercel\.app\/<\/loc>/);
  assert.match(
    sitemap,
    /<loc>https:\/\/picklepi\.vercel\.app\/privacy\.html<\/loc>/,
  );

  const manifest = JSON.parse(
    readFileSync(rootFile("public/site.webmanifest"), "utf8"),
  ) as { short_name?: string; start_url?: string };
  assert.equal(manifest.short_name, "picklePi");
  assert.equal(manifest.start_url, "/");

  assert.ok(
    existsSync(rootFile("public/favicon.svg")),
    "public/favicon.svg must exist",
  );
  assert.ok(
    existsSync(rootFile("public/og-image.png")),
    "public/og-image.png must exist",
  );

  assert.match(html, /45 guided projects/);
  assert.match(html, /<meta name="author" content="socks5-sniffer" \/>/);
  assert.doesNotMatch(html, /linkedin\.com/i);

  const privacyHtml = readFileSync(rootFile("public/privacy.html"), "utf8");
  assert.match(privacyHtml, /https:\/\/github\.com\/socks5-sniffer/);
  assert.doesNotMatch(privacyHtml, /linkedin\.com/i);
});
