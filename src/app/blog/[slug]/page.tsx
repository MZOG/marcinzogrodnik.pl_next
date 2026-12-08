import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
  markdownToHtml,
} from "@/lib/blog";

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
    // Długie tytuły bez dopisku "| Marcin Zogrodnik", żeby Google ich nie ucinał.
    title: post.title.length > 45 ? { absolute: post.title } : post.title,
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
      modifiedTime: new Date(post.updated ?? post.date).toISOString(),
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
  const related = getRelatedPosts(post);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Strona główna",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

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
    dateModified: post.updated ?? post.date,
    inLanguage: "pl-PL",
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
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
          <nav
            aria-label="Okruszki"
            className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
          >
            <Link href="/" className="hover:text-foreground">
              Strona główna
            </Link>
            <span className="text-border">/</span>
            <Link href="/blog" className="hover:text-foreground">
              Blog
            </Link>
          </nav>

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

            {post.updated && (
              <>
                <span className="text-border">·</span>
                <span>
                  zaktualizowano{" "}
                  <time dateTime={post.updated}>
                    {new Date(post.updated).toLocaleDateString("pl-PL", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </span>
              </>
            )}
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
            text-base leading-6
          "
          dangerouslySetInnerHTML={{ __html: content }}
        />

        <aside className="mt-16 rounded-2xl border bg-white p-7">
          <p className="text-sm font-medium text-muted-foreground">
            Potrzebujesz strony dla swojej firmy?
          </p>
          <p className="mt-2 text-xl md:text-2xl font-semibold tracking-[-0.02em]">
            Zaprojektuję i zakoduję ją dla Ciebie.
          </p>
          <p className="mt-3 leading-7 text-muted-foreground">
            Szybka, przygotowana pod Google i nastawiona na pozyskiwanie
            klientów. Bezpośredni kontakt z programistą, bez pośredników.
          </p>
          <Link
            href="/strony-internetowe"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
          >
            Tworzenie stron internetowych
          </Link>
        </aside>

        <div className="mt-5 md:mt-10">
          <Chat
            introMessages={[
              "Planujesz nową stronę albo aplikację? Opowiedz, czego potrzebujesz.",
            ]}
            suggestions={[
              "Strona internetowa dla firmy",
              "Landing page",
              "Aplikacja webowa",
              "Nie wiem jeszcze, chcę się poradzić",
            ]}
          />
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t pt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">
              Przeczytaj również
            </h2>
            <div className="mt-6 grid gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="rounded-xl border bg-white p-5 transition-colors hover:bg-muted/20"
                >
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
