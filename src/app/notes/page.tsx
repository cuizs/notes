import { ArticleCard } from '@/components/ArticleCard';
import { getAllArticles } from '@/lib/content';

export const metadata = {
  title: '全部文章 - 小崔编程学习笔记',
  description: '浏览所有编程学习笔记文章',
};

export default function NotesPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        全部文章
      </h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={`${article.category}-${article.slug}`} article={article} />
        ))}
      </div>
    </div>
  );
}
