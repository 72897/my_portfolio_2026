import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

// Only the index route: detail pages under [slug] emit their own, longer trail.
const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "Projects", path: "/projects" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
