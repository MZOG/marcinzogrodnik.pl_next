import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";

const BASE_URL = "https://marcinzogrodnik.pl";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentDirectory = path.join(process.cwd(), "src", "content", "blog");

  const files = fs.readdirSync(contentDirectory);

  const blogPosts = files
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");

      return {
        url: `${BASE_URL}/blog/${slug}`,
        lastModified: new Date(),
      };
    });

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
    },
    ...blogPosts,
  ];
}
