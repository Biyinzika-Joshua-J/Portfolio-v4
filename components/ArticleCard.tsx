import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Badge } from './ui/badge';

interface Props {
  title?: string;
  description: string;
  Icon: any;
  url: string;
  width?: number;
  height?: number;
  animation: string;
  medium?: string;
  publishedAt?: string;
}

const ArticleCard = ({
  title,
  description,
  Icon,
  url,
  width,
  height,
  animation,
  medium,
  publishedAt
}: Props) => {
  return (
    <Link href={url} target="_blank" className="break-inside-avoid mb-10 block">
      <Card className="group rounded-3xl border-slate-200 bg-slate-100 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex space-x-2 items-center">
              <div>
                <Icon
                  className={`transition-transform duration-300 ease-in-out transform group-hover:scale-125`}
                />
              </div>

              <div>{title && <h2 className="text-xl">{title}</h2>}</div>
            </div>

            <div>
              <Badge className="bg-primary text-accent">{medium ? medium : 'Medium'}</Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>{description}</p>
          {publishedAt ? (
            <p className="mt-4 text-sm text-muted-foreground">Published {publishedAt}</p>
          ) : null}
        </CardContent>
      </Card>
    </Link>
  );
};

export default ArticleCard;
