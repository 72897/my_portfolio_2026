import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Courses and Certifications: Google Cloud, AWS, Postman",
  description:
    "Certifications completed by Kunal Singh, from Google Cloud, AWS, Postman, HP LIFE and Forage job simulations with Walmart and Deloitte.",
  path: "/certificates",
});

const breadcrumbs = jsonLdScript(breadcrumbJsonLd([{ name: "Certifications", path: "/certificates" }]));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* After the page: shared styles target `main > section:first-child`. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
    </>
  );
}
