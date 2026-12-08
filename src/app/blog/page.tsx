import { getAllPosts } from "@/lib/blog";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Poradniki o stronach internetowych i aplikacjach",
  description:
    "Praktyczne poradniki o tworzeniu stron internetowych, aplikacji i produktów cyfrowych. Sprawdź koszty, czas realizacji i dobre praktyki.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title:
      "Poradniki o stronach internetowych i aplikacjach | Marcin Zogrodnik",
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
      <div className="mx-auto max-w-7xl px-6 py-32 lg:px-12">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm text-muted-foreground">Blog</p>

          <h1 className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Wiedza, pomysły
            <br />
            <span className="text-muted-foreground">i doświadczenie.</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Kilka rzeczy, które mogą pomóc Ci lepiej zaplanować i zrealizować
            swój cyfrowy produkt.
          </p>
        </div>

        <div className="border-t border-border">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white/90 block border-b border-border py-8 transition-colors hover:bg-muted/10 lg:py-10 hover:backdrop-blur-sm"
            >
              <article className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center md:px-10 ">
                <div className="max-w-3xl">
                  <h2 className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl leading-6">
                    {post.title}
                  </h2>

                  <p className="mt-3 leading-6 text-muted-foreground sm:text-base">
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
                      className="rounded-full bg-white border border-border px-3 py-1 text-xs text-muted-foreground"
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
    </main>
  );
}
