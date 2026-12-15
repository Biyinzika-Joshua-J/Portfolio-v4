import Image from 'next/image';
import { MapPin, Linkedin, Github, Twitter } from 'lucide-react';
import Link from 'next/link';
import TooltipWrapper from '@/components/TooltipWrapper';
import ProjectCard from '@/components/ProjectCard';
import ArticleCard from '@/components/ArticleCard';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { ScrollArea } from '@radix-ui/react-scroll-area';

import { ProjectsData, ArticlesData } from '@/data/data';

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/biyinzika-joshua-j/',
    icon: <Linkedin />
  },
  {
    name: 'GitHub',
    url: 'https://github.com/Biyinzika-Joshua-J',
    icon: <Github />
  },
  {
    name: 'Twitter/X',
    url: 'https://x.com/JoshJosephB',
    icon: <Twitter />
  }
];

export default function Home() {
  return (
    <main className="px-4 py-8 sm:px-8 sm:py-12">
      <div className="flex md:flex-row flex-col gap-10">
        <div className="md:w-1/2 w-full">
          <div className="flex flex-col items-start gap-4 sm:flex-row md:flex-col">
            <div className="bg-primary p-4 rounded-full inline-flex w-fit self-start max-md:self-center">
              <div className="h-[180px] w-[180px] overflow-hidden rounded-full">
                <Image
                  src="/joshua.png"
                  alt="Joshua Biyinzika"
                  width={180}
                  height={180}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 py-4">
              <h1 className="text-3xl font-bold py-2 sm:text-4xl">Joshua Biyinzika</h1>
              <div className="flex space-x-2 items-center font-medium">
                <MapPin size={20} />
                <span>Kampala, Uganda</span>
              </div>
            </div>
          </div>

          <Dialog>
            <p className="mt-2 text-lg leading-relaxed">
              I&apos;m Joshua, a software developer with over 3 years of professional experience
              building, maintaining and troubleshooting web applications.{' '}
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="font-medium text-primary underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Read more
                </button>
              </DialogTrigger>
            </p>
            <DialogContent className="w-[calc(100%-2rem)] max-h-[85vh] overflow-y-auto rounded-lg">
              <DialogHeader>
                <DialogTitle>About me</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m Joshua, a software developer with over 3 years of professional experience
                  building, maintaining and troubleshooting web applications. My experience spans
                  backend development with Node.js (NestJS) and Python (Django and FastAPI), REST
                  APIs, relational databases, frontend development, automated testing and production
                  deployments with CI/CD.
                </p>
                <p>
                  I regularly use AI tools such as Codex and Cursor to accelerate development.
                  I&apos;m comfortable working with AI while maintaining independent judgment,
                  verifying its output and taking full responsibility for the quality of my work.
                </p>
                <p>
                  Beyond software, I&apos;m a reader and writer with interests in psychology,
                  philosophy, technology, sales and spirituality.
                </p>
                <p>
                  I&apos;m currently open to long-term remote opportunities in software development,
                  technical support, implementation and related technical roles.
                </p>
              </div>
            </DialogContent>
          </Dialog>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="outline" className="w-full sm:w-auto">
              Download Resume
            </Button>
            <Button asChild className="w-full sm:w-auto">
              <a href="mailto:joshuabiyinzika22@gmail.com">Contact Me</a>
            </Button>
          </div>
          <div className="flex items-center space-x-4 mt-6">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.url}
                className="flex items-center space-x-2"
                target="_blank"
              >
                <TooltipWrapper content={link.name}>{link.icon}</TooltipWrapper>
              </Link>
            ))}
          </div>
        </div>

        <div className="w-full">
          <ScrollArea className="md:max-h-screen md:overflow-y-auto hide-scrollbar">
            <h2 className="text-2xl font-bold mb-6">My small bets</h2>
            <div className="columns-2 gap-10 max-md:columns-1 mt-4">
              {ProjectsData.map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  image={project.image}
                  url={project.url}
                  width={project.width}
                  height={project.height}
                  animation={project.animation}
                  type={project.type || undefined}
                  status={project.status || undefined}
                />
              ))}
            </div>

            <h2 className="text-2xl font-bold my-6">My articles</h2>
            <div className="columns-2 gap-10 max-md:columns-1 mt-4">
              {ArticlesData.map((article) => (
                <ArticleCard
                  key={article.title}
                  title={article.title}
                  description={article.description}
                  Icon={article.icon}
                  url={article.url}
                  publishedAt={article.publishedAt}
                  width={article.width}
                  height={article.height}
                  animation={article.animation}
                  medium={article.medium}
                />
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </main>
  );
}
