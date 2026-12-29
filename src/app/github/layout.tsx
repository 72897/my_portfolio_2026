import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "GitHub Repositories and Languages",
  description:
    "Public GitHub repositories and languages for Kunal Singh (@72897), loaded from the GitHub API.",
  path: "/github",
});

const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "GitHub", path: "/github" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* After the page: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
