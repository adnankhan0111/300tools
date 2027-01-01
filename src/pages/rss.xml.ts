import type { APIContext } from 'astro';
import { blogPosts } from '../data/blogPosts';
import { getAuthorBySlug } from '../data/authors';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function GET(context: APIContext) {
  const site = (context.site?.toString() || 'https://300tools.app').replace(/\/$/, '');
  const feedUrl = `${site}/rss.xml`;
  const lastBuildDate = new Date().toUTCString();

  const itemsXml = blogPosts
    .map((post) => {
      const author = getAuthorBySlug(post.authorSlug);
      const link = `${site}${post.href}`;
      const pubDate = new Date(`${post.publishedAt}T06:00:00Z`).toUTCString();
      const imageUrl = post.heroImage ? `${site}${post.heroImage}` : '';
      const categoriesXml = [post.category, ...post.tags]
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');

      const mediaTag = imageUrl
        ? `\n      <media:content url="${escapeXml(imageUrl)}" medium="image" width="1200" height="675" />`
        : '';

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <dc:creator>${escapeXml(author.name)}</dc:creator>
      <description>${escapeXml(post.description)}</description>
${categoriesXml}${mediaTag}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>300Tools.app — Guides, Playbooks &amp; Benchmarks</title>
    <link>${site}/blog/</link>
    <description>Zero-upload browser privacy workflows, portal upload checklists, and local image optimization guides by Adnan Khan.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}