import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resume and PDF Download",
  description:
    "Resume of Kunal Singh, AI engineer: experience, projects, skills, education and certifications. Download the PDF or print the page.",
  path: "/resume",
});

const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "Resume", path: "/resume" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* After the page: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
