import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

const BASE_URL = "https://marcinzogrodnik.pl";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const blogPosts = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [
    {
      url: BASE_URL,
    },
    {
      url: `${BASE_URL}/blog`,
    },
    ...blogPosts,
  ];
}
