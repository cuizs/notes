import Link from 'next/link';
import { getCategoryLabel, type ArticleMeta } from '@/lib/content';

interface ArticleCardProps {
  article: ArticleMeta;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/notes/${article.category}/${article.slug}`}
      className="block rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      <span className="mb-2 inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
        {getCategoryLabel(article.category)}
      </span>
      <h2 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {article.title}
      </h2>
      <p className="mb-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
        {article.excerpt}
      </p>
      <time className="text-xs text-zinc-500 dark:text-zinc-500">
        {article.date}
      </time>
    </Link>
  );
}
