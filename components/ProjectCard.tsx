import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props {
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  url: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  metrics?: string[];
  featured?: boolean;
}

const ProjectCard = ({
  title,
  description,
  technologies,
  image,
  url,
  githubUrl,
  caseStudyUrl,
  metrics,
  featured
}: Props) => {
  return (
    <Card
      className={cn(
        'relative flex h-full flex-col rounded-3xl border-slate-200 bg-slate-100 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800',
        featured &&
          'border-indigo-200 bg-indigo-50 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950 dark:hover:bg-indigo-900'
      )}
    >
      {!featured && (
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${title}`}
          className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      )}
      <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-4">
        {image && (
          <div
            className={cn(
              'relative h-10 w-16 shrink-0',
              featured &&
                'w-10 rounded-xl border border-indigo-200 bg-white dark:border-indigo-700 dark:bg-indigo-100'
            )}
          >
            <Image
              src={image}
              alt={featured ? `${title} logo` : ''}
              fill
              sizes={featured ? '40px' : '64px'}
              className={cn('object-contain', featured && 'p-1')}
            />
          </div>
        )}
        <CardTitle className="text-xl leading-snug">
          {title === 'Pepa' ? (
            <>
              <span className="text-green-800 dark:text-green-500">P</span>e
              <span className="text-green-800 dark:text-green-500">p</span>a
            </>
          ) : (
            title
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        <p className="leading-relaxed">{description}</p>
        {metrics && (
          <div className="flex flex-wrap gap-2" aria-label="Project usage">
            {metrics.map((metric) => (
              <span
                key={metric}
                className="rounded-full border border-indigo-200 bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-900 dark:border-indigo-700 dark:bg-indigo-900 dark:text-indigo-100"
              >
                {metric}
              </span>
            ))}
          </div>
        )}
        <p className="mt-auto text-sm text-muted-foreground">{technologies.join(' · ')}</p>
        {featured && caseStudyUrl && (
          <div className="flex flex-wrap gap-2">
            {/* Restore the Case Study button when the Brains article is published.
            <Button asChild size="sm">
              <Link href={caseStudyUrl} target="_blank" rel="noopener noreferrer">
                <BookOpen aria-hidden="true" size={16} className="mr-2" />
                Case Study
              </Link>
            </Button>
            */}
            <Button asChild size="sm" variant="outline">
              <Link href={url} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden="true" size={16} className="mr-2" />
                Live Project
              </Link>
            </Button>
          </div>
        )}
        {githubUrl && (
          <Link
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 inline-flex w-fit items-center gap-1 text-sm font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            GitHub <ArrowRight aria-hidden="true" size={16} />
          </Link>
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
