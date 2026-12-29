import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";
import { siteConfig } from "@/lib/constants";
import { absoluteUrl, breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";
import type { IBlog } from "@/types";
import { BlogPostView } from "./blog-post-view";

// Render on the server so crawlers get the article, then refresh hourly.
export const revalidate = 3600;

type PageProps = { params: Promise<{ slug: string }> };

const getPost = cache(async (slug: string): Promise<IBlog | null> => {
  try {
    await dbConnect();
    const post = await Blog.findOne({ slug, published: true }).lean();
    // Round-trip through JSON so ObjectIds and Dates become plain props.
    return post ? (JSON.parse(JSON.stringify(post)) as IBlog) : null;
  } catch (error) {
    console.error("Blog page database error:", error);
    return null;
  }
});

export async function generateStaticParams() {
  try {
    await dbConnect();
    const posts = await Blog.find({ published: true }).select("slug").lean();
    return posts.map((post) => ({ slug: post.slug }));
  } catch (error) {
    console.error("Blog static params database error:", error);
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post Not Found", robots: { index: false } };

  const metadata = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
  });
  return {
    ...metadata,
    keywords: post.tags,
    // Short posts mirrored from LinkedIn are for readers, not for search.
    ...(post.source === "linkedin" ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
      modifiedTime: post.updatedAt ? new Date(post.updatedAt).toISOString() : undefined,
      authors: [siteConfig.url],
      tags: post.tags,
      images: post.coverImage ? [post.coverImage] : metadata.openGraph?.images,
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const url = absoluteUrl(`/blog/${post.slug}`);
  const articleJsonLd = jsonLdScript({
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.updatedAt ?? post.publishedAt ?? post.createdAt,
    keywords: post.tags?.join(", "),
    image: absoluteUrl(post.coverImage || "/opengraph-image"),
    author: { "@id": `${siteConfig.url}/#person`, "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@id": `${siteConfig.url}/#person` },
    isPartOf: { "@id": `${siteConfig.url}/#website` },
  });

  const breadcrumbs = jsonLdScript(
    breadcrumbJsonLd([
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ])
  );

  return (
    <>
      <BlogPostView post={post} />
      {/* After the view: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
