import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Kunal Singh by email, phone or the message form. Links to GitHub, LinkedIn and LeetCode.",
  path: "/contact",
});

const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "Contact", path: "/contact" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* After the page: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
