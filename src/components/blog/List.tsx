import type { Post } from "@/blogData";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import PostDate from "./PostDate";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="divided-list post-list">
      {posts.map((post) => (
        <Link className="list-link" href={post.href} key={post.href}>
          <PostDate date={post.date} />
          <div>
            <h2>{post.title}</h2>
            {post.excerpt && <p className="line-clamp-2">{post.excerpt}</p>}
          </div>
          <ArrowRightIcon />
        </Link>
      ))}
    </div>
  );
}
