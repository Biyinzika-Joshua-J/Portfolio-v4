import Link from 'next/link';

import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatPublishedAt, formatReadingTime } from '@/lib/blog';
import type { OrganiPostListItem } from '@/lib/organi';
import { cn } from '@/lib/utils';

interface BlogPostCardProps {
  post: OrganiPostListItem;
  compact?: boolean;
}

export default function BlogPostCard({ post, compact = false }: BlogPostCardProps) {
  const readingTime = formatReadingTime(post.readingTimeMins);
  const publishedAt = formatPublishedAt(post.publishedAt);
  const primaryCategory = post.categories?.[0];
  const tags = post.tags?.slice(0, 3) || [];

  return (
    <Link href={`/blog/${post.slug}`} className="block h-full w-full">
      <Card
        className={cn(
          'group flex h-full flex-col overflow-hidden border-border bg-card/90 transition-colors hover:bg-secondary',
          compact
            ? 'rounded-2xl shadow-sm'
            : 'rounded-[2rem] shadow-[0_20px_60px_rgba(15,23,42,0.08)] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(15,23,42,0.14)]'
        )}
      >
        {compact && post.featuredImageUrl && (
          <div className="aspect-video overflow-hidden bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.featuredImageUrl}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        )}
        <CardHeader
          className={cn(
            'space-y-5 border-b border-border pb-5',
            compact && 'space-y-3 border-b-0 pb-4'
          )}
        >
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="rounded-full bg-foreground px-3 py-1 font-medium text-background">
              {publishedAt}
            </span>
            {readingTime && (
              <span className="rounded-full border border-border px-3 py-1">{readingTime}</span>
            )}
            {primaryCategory && (
              <span className="rounded-full border border-border px-3 py-1">
                {primaryCategory.name}
              </span>
            )}
          </div>

          <CardTitle
            className={cn(
              'leading-tight text-card-foreground transition-colors group-hover:text-foreground/80',
              compact ? 'text-xl' : 'text-3xl'
            )}
          >
            {post.title}
          </CardTitle>

          {post.excerpt && (
            <p
              className={cn(
                'max-w-3xl text-base leading-7 text-muted-foreground',
                compact && 'line-clamp-3 text-sm leading-6'
              )}
            >
              {post.excerpt}
            </p>
          )}
        </CardHeader>

        <CardContent className={cn('space-y-4 pt-6', compact && 'mt-auto pt-0')}>
          {!compact && tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.slug}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
            {!compact && (
              <div className="flex items-center gap-3">
                {post.author?.avatarUrl && (
                  <Avatar className="h-8 w-8 border border-border">
                    <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                  </Avatar>
                )}
                <span>{post.author?.name || 'Unknown author'}</span>
              </div>
            )}

            <span className="font-medium text-foreground/80 transition-colors group-hover:text-foreground">
              Read More -&gt;
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
