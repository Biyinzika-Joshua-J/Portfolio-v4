import Link from 'next/link';

import { ThemeToggleButton } from '@/components/Theme/ThemeToggleButton';

export default function AppNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-8">
        <Link
          href="/"
          className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground"
        >
          Josh Codes
        </Link>

        <div className="flex items-center gap-3">
          <Link href="/blog" className="text-sm font-medium text-foreground hover:underline">
            Articles
          </Link>
          <ThemeToggleButton />
        </div>
      </div>
    </header>
  );
}
