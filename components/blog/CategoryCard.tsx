import Link from 'next/link';

import { Card, CardContent } from '@/components/ui/card';
import type { OrganiCategoryListItem } from '@/lib/organi';

export default function CategoryCard({ category }: { category: OrganiCategoryListItem }) {
  return (
    <Link
      href={`/blog/${category.slug}`}
      className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="h-full overflow-hidden rounded-2xl transition-colors hover:bg-secondary">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          {category.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={category.imageUrl}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          )}
        </div>
        <CardContent className="space-y-1 p-5">
          <h3 className="text-lg font-semibold leading-snug">{category.name}</h3>
          <p className="text-sm text-muted-foreground">
            {category.counts.posts} {category.counts.posts === 1 ? 'post' : 'posts'}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
