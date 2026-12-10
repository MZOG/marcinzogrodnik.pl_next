import type { Metadata } from "next";

import { BlogList } from "@/components/blog-list";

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
  return <BlogList page={1} />;
}
