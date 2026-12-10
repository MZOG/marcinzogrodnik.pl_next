import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "src/content/blog");

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  tags: string[];
  published: boolean;
  content: string;
};

// Post jest widoczny tylko gdy ma `published: true` we frontmatterze.
function isPublished(data: Record<string, unknown>): boolean {
  return data.published === true;
}

// `updated` liczy się tylko wtedy, gdy jest późniejsze niż data publikacji
// (np. wpis opublikowany z kolejki dostaje nową `date`).
function parseUpdated(data: Record<string, unknown>): string | undefined {
  const date = String(data.date ?? "");
  const updated = data.updated ? String(data.updated) : undefined;

  return updated && updated > date ? updated : undefined;
}

// Data ostatniej zmiany wpisu: aktualizacja albo publikacja.
export function getLastModified(post: BlogPost): string {
  return post.updated ?? post.date;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const files = fs.readdirSync(postsDirectory);

  return files
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const filePath = path.join(postsDirectory, file);
      const fileContent = fs.readFileSync(filePath, "utf8");

      const { data, content } = matter(fileContent);

      return {
        slug,
        title: data.title,
        description: data.description,
        date: data.date,
        updated: parseUpdated(data),
        author: data.author,
        tags: data.tags ?? [],
        published: isPublished(data),
        content,
      };
    })
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(postsDirectory, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContent);

  if (!isPublished(data)) {
    return null;
  }

  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    updated: parseUpdated(data),
    author: data.author,
    tags: data.tags ?? [],
    published: true,
    content,
  };
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      score: p.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ post }) => post);
}

export async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);

  return result.toString();
}

// Paginacja listy wpisów: /blog to strona 1, /blog/2, /blog/3 itd.
export const POSTS_PER_PAGE = 5;

export function getTotalPages(): number {
  return Math.max(1, Math.ceil(getAllPosts().length / POSTS_PER_PAGE));
}

export function getPostsPage(page: number): BlogPost[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return getAllPosts().slice(start, start + POSTS_PER_PAGE);
}

// Numer strony w adresie /blog/<n>. Zwraca null, gdy segment nie jest liczbą.
export function parsePageParam(segment: string): number | null {
  return /^[1-9]\d*$/.test(segment) ? Number(segment) : null;
}
