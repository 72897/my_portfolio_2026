import { MetadataRoute } from "next";
import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";
import Project from "@/models/Project";
import { siteConfig, projects as fallbackProjects } from "@/lib/constants";

// Rebuild hourly so new blog posts and projects show up without a redeploy.
export const revalidate = 3600;

type SlugDoc = { slug: string; updatedAt?: Date };

// Priority is a hint about which pages matter most relative to each other.
const staticPaths: { path: string; priority: number }[] = [
  { path: "", priority: 1.0 },
  { path: "/about", priority: 0.9 },
  { path: "/experience", priority: 0.9 },
  { path: "/projects", priority: 0.9 },
  { path: "/resume", priority: 0.8 },
  { path: "/skills", priority: 0.7 },
  { path: "/certificates", priority: 0.6 },
  { path: "/blog", priority: 0.6 },
  { path: "/contact", priority: 0.5 },
  { path: "/github", priority: 0.4 },
  { path: "/leetcode", priority: 0.4 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // No lastModified here: stamping every static page with the build time
  // teaches crawlers to ignore the field.
  const staticUrls: MetadataRoute.Sitemap = staticPaths.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "monthly",
    priority,
  }));

  // /projects/[slug] serves a project from the database or, failing that, from
  // constants.ts, so both sets of slugs are valid URLs.
  const projectModified = new Map<string, Date | undefined>(
    fallbackProjects.map((project) => [project.slug, undefined])
  );
  let blogUrls: MetadataRoute.Sitemap = [];

  try {
    await dbConnect();

    const blogs = await Blog.find({ published: true, source: { $ne: "linkedin" } }).select("slug updatedAt").lean<SlugDoc[]>();
    blogUrls = blogs.map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: blog.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

    const projects = await Project.find({}).select("slug updatedAt").lean<SlugDoc[]>();
    for (const project of projects) {
      projectModified.set(project.slug, project.updatedAt);
    }
  } catch (error) {
    console.error("Sitemap generation database error:", error);
    // At runtime, keep serving the last good sitemap rather than caching a partial one.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
  }

  const projectUrls: MetadataRoute.Sitemap = [...projectModified].map(([slug, lastModified]) => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // An empty blog index is not worth a crawl; list it once there are posts.
  const pages = blogUrls.length
    ? staticUrls
    : staticUrls.filter((entry) => entry.url !== `${baseUrl}/blog`);

  return [...pages, ...blogUrls, ...projectUrls];
}
