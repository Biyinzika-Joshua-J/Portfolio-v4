import type { MetadataRoute } from 'next';

import { getAllOrganiCategories, getOrganiPostsPage } from '@/lib/organi';

const siteUrl = 'https://josh-codes.dev';

// Blog content changes independently of deployments.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    { url: siteUrl },
    { url: `${siteUrl}/blog` },
    { url: `${siteUrl}/sell-online` }
  ];
  const slugs = new Set<string>();

  try {
    const categories = await getAllOrganiCategories();
    for (const category of categories) {
      slugs.add(category.slug);
      entries.push({ url: `${siteUrl}/blog/${encodeURIComponent(category.slug)}` });
    }
  } catch {
    // Keep the sitemap available when the blog API is unavailable.
  }

  try {
    let page = 1;
    let hasNextPage = true;

    while (hasNextPage) {
      const response = await getOrganiPostsPage({ page, limit: 100 });

      for (const post of response.items) {
        if (slugs.has(post.slug)) continue;
        slugs.add(post.slug);

        const publishedAt = post.publishedAt ? new Date(post.publishedAt) : null;
        entries.push({
          url: `${siteUrl}/blog/${encodeURIComponent(post.slug)}`,
          ...(publishedAt && !Number.isNaN(publishedAt.getTime())
            ? { lastModified: publishedAt }
            : {})
        });
      }

      hasNextPage = response.pagination?.hasNextPage ?? false;
      page += 1;
    }
  } catch {
    // The static pages and any blog entries already fetched remain available.
  }

  return entries;
}
