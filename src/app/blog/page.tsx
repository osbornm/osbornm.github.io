import { archiveMetadata } from "@/data/blogMetadata";
import { getPagingInfo, getPostPage } from "@/blogData";
import PostList from "@/components/blog/List";
import BlogListHeader from "@/components/blog/ListHeader";
import { Pagination } from "@/components/blog/Pagination";

export const metadata = archiveMetadata(1);

export default async function Page() {
  const currentPage = 1;
  const pagingInfo = await getPagingInfo();
  const pagePosts = await getPostPage(currentPage);

  return (
    <main className="wrap page">
      <BlogListHeader />
      <PostList posts={pagePosts} />
      <Pagination currentPage={currentPage} totalPages={pagingInfo.pageCount} />
    </main>
  );
}
