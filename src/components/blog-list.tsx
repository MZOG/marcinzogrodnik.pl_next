import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { getAllPosts, getPostsPage, getTotalPages, type BlogPost } from "@/lib/blog";
import { Breadcrumbs, JsonLd, SITE_URL } from "@/components/page-sections";
import { cn } from "@/lib/utils";

export function blogPageHref(page: number) {
  return page <= 1 ? "/blog" : `/blog/${page}`;
}

export function BlogList({ page }: { page: number }) {
  const posts = getPostsPage(page);
  const newestSlug = getAllPosts()[0]?.slug;
  const totalPages = getTotalPages();
  const isFirst = page === 1;

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      ...(isFirst
        ? []
        : [
            {
              "@type": "ListItem",
              position: 3,
              name: `Strona ${page}`,
              item: `${SITE_URL}${blogPageHref(page)}`,
            },
          ]),
    ],
  };

  return (
    <main className="min-h-dvh">
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-24 lg:px-12">
        <div className="mb-16 max-w-2xl">
          {isFirst ? (
            <Breadcrumbs current="Blog" />
          ) : (
            <Breadcrumbs
              current={`Strona ${page}`}
              parents={[{ label: "Blog", href: "/blog" }]}
            />
          )}

          <h1 className="text-[2.5rem] leading-[1.08] font-medium tracking-[-0.045em] sm:text-6xl">
            Wiedza, pomysły
            <br />
            <span className="text-muted-foreground">i doświadczenie.</span>
          </h1>

          {isFirst ? (
            <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Kilka rzeczy, które mogą pomóc Ci lepiej zaplanować i
              zrealizować swój cyfrowy produkt.
            </p>
          ) : (
            <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Strona {page} z {totalPages}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {posts.map((post, index) => (
            <PostCard
              key={post.slug}
              post={post}
              featured={index === 0}
              isNewest={post.slug === newestSlug}
            />
          ))}
        </div>

        <Pagination page={page} totalPages={totalPages} />
      </div>

      <JsonLd data={breadcrumbs} />
    </main>
  );
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function PostCard({
  post,
  featured,
  isNewest,
}: {
  post: BlogPost;
  featured: boolean;
  isNewest: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group relative flex flex-col rounded-xl border bg-card p-6 transition-colors hover:border-primary/40 hover:bg-secondary sm:p-8",
        featured && "md:col-span-2 lg:p-10",
        isNewest && "border-primary/30",
      )}
    >
      <article className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          {isNewest && (
            <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
              Nowy
            </span>
          )}
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <h2
          className={cn(
            "mt-5 font-medium tracking-[-0.025em] transition-colors group-hover:text-primary",
            featured
              ? "max-w-3xl text-[1.5rem] leading-[1.25] sm:text-[2rem] sm:leading-[1.2]"
              : "text-[1.25rem] leading-[1.3] sm:text-[1.375rem]",
          )}
        >
          {post.title}
        </h2>

        <p
          className={cn(
            "mt-3 text-[15px] leading-[1.65] text-muted-foreground",
            featured && "max-w-2xl sm:text-base sm:leading-7",
          )}
        >
          {post.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6 text-[13px] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && (
              <>
                <span className="text-border">·</span>
                <span>
                  zaktualizowano{" "}
                  <time dateTime={post.updated}>
                    {formatDate(post.updated)}
                  </time>
                </span>
              </>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors group-hover:text-primary">
            Czytaj
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </span>
        </div>
      </article>
    </Link>
  );
}

function Pagination({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const edge =
    "inline-flex h-11 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors hover:bg-card";

  return (
    <nav
      aria-label="Strony bloga"
      className="mt-12 flex items-center justify-between gap-4"
    >
      {page > 1 ? (
        <Link href={blogPageHref(page - 1)} rel="prev" className={edge}>
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">Nowsze wpisy</span>
          <span className="sr-only sm:hidden">Poprzednia strona</span>
        </Link>
      ) : (
        <span aria-hidden className="w-11 sm:w-36" />
      )}

      <ol className="flex flex-wrap items-center justify-center gap-1">
        {pages.map((n) => {
          const current = n === page;
          return (
            <li key={n}>
              <Link
                href={blogPageHref(n)}
                aria-current={current ? "page" : undefined}
                aria-label={`Strona ${n}`}
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-md text-sm font-medium transition-colors",
                  current
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                {n}
              </Link>
            </li>
          );
        })}
      </ol>

      {page < totalPages ? (
        <Link href={blogPageHref(page + 1)} rel="next" className={edge}>
          <span className="hidden sm:inline">Starsze wpisy</span>
          <span className="sr-only sm:hidden">Następna strona</span>
          <ArrowRight className="size-4" />
        </Link>
      ) : (
        <span aria-hidden className="w-11 sm:w-36" />
      )}
    </nav>
  );
}
