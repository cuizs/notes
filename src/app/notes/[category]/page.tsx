import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/ArticleCard';
import {
  getArticlesByCategory,
  getCategoryLabel,
  getAllCategories,
  type Category,
} from '@/lib/content';

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const label = getCategoryLabel(category as Category);
  return {
    title: `${label} - 小崔编程学习笔记`,
    description: `${label}分类下的编程学习笔记`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!getAllCategories().includes(category as Category)) {
    notFound();
  }

  const articles = getArticlesByCategory(category as Category);
  const label = getCategoryLabel(category as Category);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        {label}
      </h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
