import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/page-sections";
import { notFound, permanentRedirect } from "next/navigation";

import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
  getTotalPages,
  markdownToHtml,
  parsePageParam,
} from "@/lib/blog";
import { BlogList, blogPageHref } from "@/components/blog-list";

import { Chat } from "@/components/chat";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const SITE_URL = "https://marcinzogrodnik.pl";

// Ta sama trasa obsługuje wpisy (/blog/<slug>) i strony listy (/blog/2, /blog/3...).
export function generateStaticParams() {
  const pages = Array.from({ length: getTotalPages() - 1 }, (_, i) => ({
    slug: String(i + 2),
  }));

  return [...getAllPosts().map((post) => ({ slug: post.slug })), ...pages];
}

function getListPage(slug: string): number | null {
  const page = parsePageParam(slug);
  if (page === null) return null;
  if (page === 1) permanentRedirect("/blog");
  if (page > getTotalPages()) notFound();
  return page;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const listPage = getListPage(slug);
  if (listPage !== null) {
    const path = blogPageHref(listPage);
    return {
      title: `Poradniki o stronach internetowych i aplikacjach - strona ${listPage}`,
      description: `Poradniki o tworzeniu stron internetowych, aplikacji i produktów cyfrowych, strona ${listPage} z ${getTotalPages()}.`,
      alternates: { canonical: path },
      openGraph: { url: path, type: "website" },
    };
  }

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

  const listPage = getListPage(slug);
  if (listPage !== null) {
    return <BlogList page={listPage} />;
  }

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
      <article className="mx-auto max-w-3xl px-6 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-24">
        <header>
          <Breadcrumbs
            current={post.title}
            parents={[{ label: "Blog", href: "/blog" }]}
          />

          <div className="flex flex-wrap items-center gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-8 text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08] lg:text-6xl">
            {post.title}
          </h1>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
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

        <aside className="mt-16 rounded-xl border bg-card p-6 sm:p-7">
          <p className="text-sm font-medium text-muted-foreground">
            Potrzebujesz strony dla swojej firmy?
          </p>
          <p className="mt-2 text-xl font-medium tracking-[-0.03em] md:text-2xl">
            Zaprojektuję i zakoduję ją dla Ciebie.
          </p>
          <p className="mt-3 leading-7 text-muted-foreground">
            Szybka, przygotowana pod Google i nastawiona na pozyskiwanie
            klientów. Bezpośredni kontakt z programistą, bez pośredników.
          </p>
          <Link
            href="/strony-internetowe"
            className="mt-5 inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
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
            <h2 className="text-2xl font-medium tracking-[-0.03em]">
              Przeczytaj również
            </h2>
            <div className="mt-6 grid gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="rounded-xl border bg-card p-5 transition-colors hover:bg-muted/60"
                >
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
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
