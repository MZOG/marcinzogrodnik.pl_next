import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getAllPosts, getPostBySlug, markdownToHtml } from "@/lib/blog";

import { Chat } from "@/components/chat";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const SITE_URL = "https://marcinzogrodnik.pl";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [
      {
        name: post.author,
      },
    ],
    creator: post.author,
    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: "Marcin Zogrodnik",
      locale: "pl_PL",
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
      tags: post.tags,
    },

    twitter: {
      card: "summary",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const content = await markdownToHtml(post.content);

  const url = `${SITE_URL}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: "Marcin Zogrodnik",
      url: SITE_URL,
    },
    keywords: post.tags,
    url,
  };

  return (
    <main className="min-h-dvh">
      <article className="mx-auto max-w-3xl px-6 py-32">
        <header>
          <div className="flex flex-wrap items-center gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white border border-border px-3 py-1 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-8 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {post.description}
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
            <span>{post.author}</span>

            <span className="text-border">·</span>

            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("pl-PL", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </div>
        </header>

        <div
          className="
            typeset typeset-docs
            prose prose-neutral mt-16 max-w-none
            dark:prose-invert
            prose-headings:tracking-[-0.02em]
            prose-p:leading-8
            prose-a:text-foreground
            prose-a:underline
            prose-strong:text-foreground
          "
          dangerouslySetInnerHTML={{ __html: content }}
        />

        <div className="mt-5 md:mt-10">
          <Chat />
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
