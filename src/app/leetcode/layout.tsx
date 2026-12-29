import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "LeetCode Problem-Solving Stats",
  description:
    "LeetCode problems solved by Kunal Singh (@kunal26_7), broken down by difficulty.",
  path: "/leetcode",
});

const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "LeetCode", path: "/leetcode" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* After the page: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
