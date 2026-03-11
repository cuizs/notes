import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export type Category = 'frontend' | 'ai' | 'fullstack';

export interface ArticleMeta {
  title: string;
  date: string;
  category: Category;
  excerpt: string;
  slug: string;
}

export interface Article extends ArticleMeta {
  content: string;
}

const CATEGORY_LABELS: Record<Category, string> = {
  frontend: '前端',
  ai: 'AI',
  fullstack: '全栈',
};

export function getCategoryLabel(category: Category): string {
  return CATEGORY_LABELS[category];
}

export function getAllCategories(): Category[] {
  return ['frontend', 'ai', 'fullstack'];
}

function getContentDir(category: Category): string {
  return path.join(CONTENT_DIR, category);
}

function getSlugFromFilename(filename: string): string {
  return filename.replace(/\.mdx?$/, '');
}

export function getAllArticles(): ArticleMeta[] {
  const categories = getAllCategories();
  const articles: ArticleMeta[] = [];

  for (const category of categories) {
    const dir = getContentDir(category);
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f));

    for (const file of files) {
      const slug = getSlugFromFilename(file);
      const filePath = path.join(dir, file);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const { data } = matter(fileContent);

      articles.push({
        title: data.title || slug,
        date: data.date || '',
        category,
        excerpt: data.excerpt || '',
        slug,
      });
    }
  }

  return articles.sort((a, b) => (b.date > a.date ? 1 : -1));
}

export function getArticlesByCategory(category: Category): ArticleMeta[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getArticle(category: Category, slug: string): Article | null {
  const dir = getContentDir(category);
  const extensions = ['.mdx', '.md'];
  let filePath: string | null = null;

  for (const ext of extensions) {
    const p = path.join(dir, `${slug}${ext}`);
    if (fs.existsSync(p)) {
      filePath = p;
      break;
    }
  }

  if (!filePath) return null;

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);

  return {
    title: data.title || slug,
    date: data.date || '',
    category,
    excerpt: data.excerpt || '',
    slug,
    content,
  };
}

export function getAllArticlePaths(): { category: Category; slug: string }[] {
  const articles = getAllArticles();
  return articles.map((a) => ({ category: a.category, slug: a.slug }));
}
