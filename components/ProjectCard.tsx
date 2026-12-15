import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  url: string;
}

const ProjectCard = ({ title, description, technologies, image, url }: Props) => {
  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="flex h-full flex-col rounded-3xl transition-colors hover:bg-secondary">
        <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-4">
          {image && (
            <div className="relative h-10 w-16 shrink-0">
              <Image src={image} alt="" fill sizes="64px" className="object-contain" />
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
          <p className="mt-auto text-sm text-muted-foreground">{technologies.join(' · ')}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ProjectCard;
