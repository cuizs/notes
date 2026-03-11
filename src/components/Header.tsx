import Link from 'next/link';
import { getAllCategories, getCategoryLabel } from '@/lib/content';

export function Header() {
  const categories = getAllCategories();

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold text-zinc-900 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300"
        >
          小崔编程学习笔记
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/notes"
            className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            全部文章
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/notes/${cat}`}
              className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {getCategoryLabel(cat)}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
