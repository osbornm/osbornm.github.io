import type { MetadataRoute } from "next";
import { getPagingInfo, getPosts } from "@/blogData";
import Bookshelf from "@/data/bookService";
import { shelfPath, SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const { pageCount } = await getPagingInfo();
  const paths = [
    "/",
    "/about",
    "/talks",
    "/blog",
    ...Array.from({ length: pageCount - 1 }, (_, i) => `/blog/${i + 2}`),
    ...posts.map((post) => post.href),
    "/books",
    "/books/all",
    ...Bookshelf.getYearList()
      .map(shelfPath)
      .filter((path) => path !== "/books"),
    ...Bookshelf.getBookSlugs().map((slug) => `/books/${slug}`),
    "/books/collections",
    ...Bookshelf.getCuratedLists().map((list) => `/books/collections/${list.slug}`),
  ];

  // Build timestamps don't describe content changes. Omit lastmod until real edits are tracked.
  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
