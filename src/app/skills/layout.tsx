import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skills: Python, TypeScript, Next.js and AI Automation",
  description:
    "The languages, frameworks and tools Kunal Singh works with: Python, TypeScript, React, Next.js, Node.js, LangChain, n8n, Dify and MCP servers.",
  path: "/skills",
});

const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "Skills", path: "/skills" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* After the page: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
