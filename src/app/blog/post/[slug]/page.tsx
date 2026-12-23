import JsonLd from "@/components/JsonLd";
import { pageMetadata, person } from "@/data/seo";
import { SITE_NAME, SITE_URL } from "@/data/site";
import { getPostBySlug, getPosts } from "@/blogData";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import PostDate from "@/components/blog/PostDate";
import "highlight.js/styles/github-dark.css";
import "./post.css";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const data = await getPostBySlug(slug);
  if (!data) notFound();

  return (
    <main className="wrap page">
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: data.title,
          description: data.description,
          url: SITE_URL + data.href,
          mainEntityOfPage: SITE_URL + data.href,
          datePublished: data.date,
          author: { "@type": "Person", "@id": person["@id"], name: SITE_NAME, url: person.url },
          image: data.rawFrontMatter.image && new URL(data.rawFrontMatter.image, SITE_URL).href,
        }}
      />
      <article className="mx-auto max-w-3xl">
        <Link href="/blog" className="text-link back-link">
          <ArrowLeftIcon /> Blog
        </Link>
        <header>
          <div className="eyebrow flex flex-wrap items-center gap-x-3">
            <Link href="/about">{SITE_NAME}</Link>
            <span aria-hidden="true">·</span>
            <PostDate date={data.date} />
          </div>
          <h1 className="display-title mt-3">{data.title}</h1>
          {data.excerpt && <p className="page-lead">{data.excerpt}</p>}
        </header>
        <div className="blog">
          <data.Component />
        </div>
      </article>
    </main>
  );
}

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return pageMetadata({
    path: post.href,
    title: post.title,
    description: post.description,
    published: post.date,
    image: post.rawFrontMatter.image
      ? { url: new URL(post.rawFrontMatter.image, SITE_URL).href, alt: post.title }
      : undefined,
  });
}
