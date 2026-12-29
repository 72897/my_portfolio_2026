import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Experience: AI Engineer at Technocratiq Digital",
  description:
    "Work history of Kunal Singh: AI engineer (previously software engineer) at Technocratiq Digital, with earlier internships at Manipal Business Solution, Thales Group and MI Matdar.",
  path: "/experience",
});

const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "Experience", path: "/experience" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* After the page: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
