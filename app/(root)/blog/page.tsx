import type { Metadata } from 'next';

import BlogPostCard from '@/components/blog/BlogPostCard';
import CategoryCard from '@/components/blog/CategoryCard';
import { getAllOrganiCategories, getOrganiFeaturedPosts } from '@/lib/organi';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog | Biyinzika Joshua',
  description: 'Writing from the Josh Codes blog.'
};

export default async function BlogPage() {
  const [categoryResult, featuredResult] = await Promise.allSettled([
    getAllOrganiCategories(true),
    getOrganiFeaturedPosts(6)
  ]);
  const categories = categoryResult.status === 'fulfilled' ? categoryResult.value : [];
  const featuredPosts = featuredResult.status === 'fulfilled' ? featuredResult.value.items : [];

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground transition-colors md:px-8 md:py-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12">
        <section className="space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Writing
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
            I build things and write sometimes...
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            Tech, Faith, Fiction, Philosophy, Entrepreneurship and all those unhinged ideas I
            definitely don&apos;t want my mom reading xD
          </p>
        </section>

        <section className="space-y-6" aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="text-2xl font-semibold tracking-tight">
            Featured Categories
          </h2>
          {categories.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-border px-6 py-8 text-muted-foreground">
              {categoryResult.status === 'rejected'
                ? 'Featured categories are unavailable right now.'
                : 'No featured categories are available yet.'}
            </p>
          )}
        </section>

        <section className="space-y-6" aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="text-2xl font-semibold tracking-tight">
            Featured Posts
          </h2>
          {featuredPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} compact />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-border px-6 py-8 text-muted-foreground">
              {featuredResult.status === 'rejected'
                ? 'Featured posts are unavailable right now.'
                : 'No featured posts are available yet.'}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
