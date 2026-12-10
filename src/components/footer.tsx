import Image from "next/image";
import Link from "next/link";

import { getAllPosts } from "@/lib/blog";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/lib/contact";

const navigation = [
  {
    label: "Usługi",
    href: "/uslugi",
  },
  {
    label: "Strony internetowe",
    href: "/strony-internetowe",
  },
  {
    label: "Proces",
    href: "/proces",
  },
  {
    label: "Opinie",
    href: "/opinie",
  },
  {
    label: "Blog",
    href: "/blog",
  },
];

export function Footer() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_auto_1.5fr] lg:gap-20">
          {/* LOGO */}
          <div>
            <Link href="/" aria-label="Marcin Zogrodnik">
              <Image
                src="/mz-logo-dark.svg"
                alt="Marcin Zogrodnik"
                width={44}
                height={44}
              />
            </Link>

            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
              Tworzę strony, aplikacje i narzędzia dopasowane do konkretnych
              potrzeb.
            </p>

            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
              Katowice i cały Śląsk, zdalnie w całej Polsce.
            </p>

            <address className="mt-6 flex flex-col gap-1 text-sm not-italic">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="w-fit underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              <a
                href={CONTACT_PHONE_HREF}
                className="w-fit underline-offset-4 hover:underline"
              >
                {CONTACT_PHONE}
              </a>
            </address>
          </div>

          {/* NAWIGACJA */}
          <div>
            <p className="mb-5 text-sm font-medium">Nawigacja</p>

            <nav className="flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* ARTYKUŁY */}
          <div>
            <p className="mb-5 text-sm font-medium">Artykuły</p>

            <div className="flex flex-col">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group border-b border-border/50 py-3 first:pt-0 last:border-b-0"
                >
                  <div className="text-sm leading-5 transition-colors group-hover:text-muted-foreground">
                    {post.title}
                  </div>

                  <div className="mt-1 text-xs text-muted-foreground">
                    {new Date(post.date).toLocaleDateString("pl-PL")}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Marcin Zogrodnik</span>

          <span>Wszystkie prawa zastrzeżone.</span>
        </div>
      </div>
    </footer>
  );
}
