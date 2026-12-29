// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync, readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import rehypeArticle from './scripts/rehype-article.mjs';

// Canonical production origin. Override with SITE_URL once the final
// domain decision (sivanmanagment.com vs sivanmanagement.com) is made.
const SITE = process.env.SITE_URL || 'https://sivanmanagment.com';

const LOCALES = ['en', 'he', 'el', 'fr', 'de', 'nl', 'ru', 'zh-cn'];

/** Articles with their own cover in public/insights/media get an image and a last-modified date in the sitemap. */
/** @param {import("@astrojs/sitemap").SitemapItem} item */
function withArticleImage(item) {
  const m = new URL(item.url).pathname.match(/^\/(?:([a-z-]+)\/)?insights\/([a-z0-9-]+)\/$/);
  if (!m) return item;
  const cover = `insights/media/${m[2]}-1536.webp`;
  const source = new URL(`./src/content/insights/${m[1] ?? 'en'}/${m[2]}.md`, import.meta.url);
  if (!existsSync(source) || !existsSync(new URL(`./public/${cover}`, import.meta.url))) return item;
  const text = readFileSync(source, 'utf8');
  const date = (text.match(/^updated: *(\S+)/m) ?? text.match(/^date: *(\S+)/m))?.[1];
  return { ...item, ...(date ? { lastmod: new Date(date).toISOString() } : {}), img: [{ url: new URL(cover, SITE).href }] };
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  // Fully static HTML. The lead form posts to public/api/lead/index.php (PHP on the cPanel host).
  output: 'static',
  build: { format: 'directory' },
  image: { responsiveStyles: true },
  markdown: { rehypePlugins: [rehypeArticle] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you/') && !page.includes('/admin/'),
      serialize: withArticleImage,
      i18n: {
        defaultLocale: 'en',
        locales: Object.fromEntries(
          LOCALES.map((l) => [l, l === 'zh-cn' ? 'zh-CN' : l]),
        ),
      },
    }),
  ],
  server: { host: true },
});
