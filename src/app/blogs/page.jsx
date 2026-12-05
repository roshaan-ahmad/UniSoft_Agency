import { blogs } from "./data.js";
import SeoSchema from "../components/SeoSchema";
import { blogIndexSchema, breadcrumbSchema } from "../lib/schema";
import BlogExplorer from "./BlogExplorer";
import { getIndexItems } from "./utils";
import "./blogs.css";

const description =
  "Practical guides on Next.js, web development, SEO, UI/UX design and AI automation for businesses, written by the UniSoft team.";

export const metadata = {
  title: "Blog – Web Development, SEO & AI Insights",
  description,
  alternates: { canonical: "/blogs" },
  openGraph: {
    type: "website",
    url: "/blogs",
    siteName: "UniSoft",
    title: "UniSoft Blog – Web Development, SEO & AI Insights",
    description,
    images: ["/og-image.jpg"],
  },
};

export default function BlogsPage() {
  // Only slim metadata is sent to the browser, never full article bodies.
  const items = getIndexItems(blogs);

  return (
    <main className="jr jr-index">
      <SeoSchema schema={blogIndexSchema(blogs)} />
      <SeoSchema
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
        ])}
      />

      <BlogExplorer items={items} year={new Date().getFullYear()} />
    </main>
  );
}
