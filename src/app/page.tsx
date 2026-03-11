import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { getAllArticles } from '@/lib/content';

export default function HomePage() {
  const articles = getAllArticles().slice(0, 6);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <section className="mb-16">
        <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          小崔编程学习笔记
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          个人编程学习记录，涵盖前端、AI、全栈等技术学习内容。
        </p>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            最新文章
          </h2>
          <Link
            href="/notes"
            className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            查看全部 →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={`${article.category}-${article.slug}`} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
