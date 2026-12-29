import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About: AI Engineer in Delhi NCR",
  description:
    "About Kunal Singh: AI engineer at Technocratiq Digital in Delhi, B.Tech in Computer Science from Gautam Buddha University. Summary, education, languages and achievements.",
  path: "/about",
});

const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "About", path: "/about" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* After the page: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
