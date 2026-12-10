import type { MetadataRoute } from "next";
import { getAllPosts, getLastModified, getTotalPages } from "@/lib/blog";

const BASE_URL = "https://marcinzogrodnik.pl";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const blogPosts = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(getLastModified(post)),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const latestPost = posts.length
    ? new Date(posts.map(getLastModified).sort().at(-1)!)
    : undefined;

  return [
    {
      url: BASE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/strony-internetowe`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...["uslugi", "proces", "opinie"].map((path) => ({
      url: `${BASE_URL}/${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "uslugi" ? 0.9 : 0.6,
    })),
    {
      url: `${BASE_URL}/blog`,
      lastModified: latestPost,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...Array.from({ length: getTotalPages() - 1 }, (_, i) => ({
      url: `${BASE_URL}/blog/${i + 2}`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...blogPosts,
  ];
}
