import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import {
  Breadcrumbs,
  JsonLd,
  SITE_URL,
  breadcrumbJsonLd,
} from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Poradniki o stronach internetowych i aplikacjach",
  description:
    "Praktyczne poradniki o tworzeniu stron internetowych, aplikacji i produktów cyfrowych. Sprawdź koszty, czas realizacji i dobre praktyki.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Poradniki o stronach internetowych i aplikacjach | Marcin Zogrodnik",
    description:
      "Praktyczne poradniki o tworzeniu stron internetowych, aplikacji i produktów cyfrowych.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-dvh">
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-24 lg:px-12">
        <div className="mb-16 max-w-2xl">
          <Breadcrumbs current="Blog" />

          <h1 className="text-[2.5rem] leading-[1.08] font-medium tracking-[-0.045em] sm:text-6xl">
            Wiedza, pomysły
            <br />
            <span className="text-muted-foreground">i doświadczenie.</span>
          </h1>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Kilka rzeczy, które mogą pomóc Ci lepiej zaplanować i zrealizować
            swój cyfrowy produkt.
          </p>
        </div>

        <div className="border-t border-border">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block border-b border-border py-8 transition-colors hover:bg-card lg:py-10"
            >
              <article className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center sm:px-6">
                <div className="max-w-3xl">
                  <h2 className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                    {post.title}
                  </h2>

                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                    {post.description}
                  </p>

                  <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{post.author}</span>
                    <span className="text-border">·</span>
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("pl-PL")}
                    </time>
                    {post.updated && (
                      <>
                        <span className="text-border">·</span>
                        <span>
                          zaktualizowano{" "}
                          <time dateTime={post.updated}>
                            {new Date(post.updated).toLocaleDateString("pl-PL")}
                          </time>
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
      <JsonLd data={breadcrumbJsonLd("Blog", `${SITE_URL}/blog`)} />
    </main>
  );
}
