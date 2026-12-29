import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";
import type { IBlog } from "@/types";
import { BlogFeed } from "./blog-feed";

// Rendered on the server so the post list is in the HTML crawlers read; refreshed hourly.
export const revalidate = 3600;

const MAX_POSTS = 200;

async function getPosts(): Promise<IBlog[]> {
  try {
    await dbConnect();
    const posts = await Blog.find({ published: true })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(MAX_POSTS)
      .select("-content")
      .lean();
    // Round-trip through JSON so ObjectIds and Dates become plain props.
    return JSON.parse(JSON.stringify(posts)) as IBlog[];
  } catch (error) {
    console.error("Blog page database error:", error);
    return [];
  }
}

export default async function BlogPage() {
  return <BlogFeed posts={await getPosts()} />;
}
