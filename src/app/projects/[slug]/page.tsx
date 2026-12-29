import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";
import { projects as fallbackProjects, siteConfig } from "@/lib/constants";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  clipDescription,
  jsonLdScript,
  pageMetadata,
} from "@/lib/seo";
import type { IProject } from "@/types";
import { ProjectDetailView } from "./project-detail-view";

// Render on the server so crawlers get the project page, then refresh hourly.
export const revalidate = 3600;

type PageProps = { params: Promise<{ slug: string }> };

const getProject = cache(async (slug: string): Promise<IProject | null> => {
  try {
    await dbConnect();
    const project = await Project.findOne({ slug })
      .select("-metrics -challenges -solutions -architectureSteps")
      .lean();
    // Round-trip through JSON so ObjectIds and Dates become plain props.
    if (project) return JSON.parse(JSON.stringify(project)) as IProject;
  } catch (error) {
    console.error("Project page database error:", error);
  }
  return fallbackProjects.find((p) => p.slug === slug) ?? null;
});

export async function generateStaticParams() {
  return fallbackProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project Not Found", robots: { index: false } };

  const metadata = pageMetadata({
    // Name the stack in the title: people search for the project by what it is built with.
    title: project.techStack?.length
      ? `${project.title} (${project.techStack.slice(0, 3).join(", ")})`
      : project.title,
    description: clipDescription(
      project.description.length >= 90
        ? project.description
        : project.longDescription || project.description
    ),
    path: `/projects/${project.slug}`,
  });
  return {
    ...metadata,
    keywords: project.techStack,
    ...(project.image
      ? { openGraph: { ...metadata.openGraph, images: [project.image] } }
      : {}),
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const url = absoluteUrl(`/projects/${project.slug}`);
  const externalLinks = [project.liveUrl, project.githubUrl].filter(Boolean);
  const projectJsonLd = jsonLdScript({
    // Not SoftwareApplication: that type needs price and rating data to be valid.
    "@type": project.githubUrl ? "SoftwareSourceCode" : "CreativeWork",
    "@id": `${url}#project`,
    name: project.title,
    description: project.longDescription || project.description,
    url,
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    ...(project.year ? { dateCreated: project.year } : {}),
    keywords: project.techStack?.join(", "),
    ...(project.image ? { image: absoluteUrl(project.image) } : {}),
    ...(externalLinks.length > 0 ? { sameAs: externalLinks } : {}),
    author: { "@id": `${siteConfig.url}/#person`, "@type": "Person", name: siteConfig.name, url: siteConfig.url },
  });

  const breadcrumbs = jsonLdScript(
    breadcrumbJsonLd([
      { name: "Projects", path: "/projects" },
      { name: project.title, path: `/projects/${project.slug}` },
    ])
  );

  return (
    <>
      <ProjectDetailView project={project} />
      {/* After the view: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: projectJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
