import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';
import {
  getArticle,
  getCategoryLabel,
  getAllArticlePaths,
  getAllCategories,
  type Category,
} from '@/lib/content';
import Link from 'next/link';

export function generateStaticParams() {
  return getAllArticlePaths().map(({ category, slug }) => ({ category, slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const article = getArticle(category as Category, slug);
  if (!article) return {};
  return {
    title: `${article.title} - 小崔编程学习笔记`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;

  if (!getAllCategories().includes(category as Category)) {
    notFound();
  }

  const article = getArticle(category as Category, slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href={`/notes/${category}`}
        className="mb-6 inline-block text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        ← {getCategoryLabel(category as Category)}
      </Link>
      <header className="mb-8">
        <span className="mb-2 inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          {getCategoryLabel(article.category)}
        </span>
        <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          {article.title}
        </h1>
        <time className="text-sm text-zinc-500 dark:text-zinc-500">
          {article.date}
        </time>
      </header>
      <div className="prose prose-zinc dark:prose-invert prose-pre:bg-zinc-900 prose-pre:text-zinc-100 max-w-none prose-headings:font-semibold prose-a:text-blue-600 dark:prose-a:text-blue-400">
        <MDXRemote
          source={article.content}
          options={{
            mdxOptions: {
              rehypePlugins: [rehypeHighlight],
            },
          }}
        />
      </div>
    </article>
  );
}
