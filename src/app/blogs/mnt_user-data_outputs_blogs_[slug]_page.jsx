import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { blogs } from "../data";
import SeoSchema from "../../components/SeoSchema";
import { articleSchema, breadcrumbSchema } from "../../lib/schema";
import {
  getDescription,
  normalizeContent,
  formatDate,
  getHeadings,
  getReadTime,
  getTheme,
  slugify,
  SERVICE_LINKS,
} from "../utils";
import ArticleArt from "../ArticleArt";
import BlogReadingProgress from "../BlogReadingProgress";
import BlogToc from "../BlogToc";
import "../blogs.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

function nodeText(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  return nodeText(node.props?.children);
}

const mdComponents = {
  p: ({ node, ...props }) => <p className="blog-p" {...props} />,
  li: ({ node, ...props }) => <li className="blog-li" {...props} />,
  h2: ({ node, children, ...props }) => (
    <h2 id={slugify(nodeText(children))} className="blog-h2" {...props}>
      {children}
    </h2>
  ),
  h3: ({ node, ...props }) => <h3 className="blog-h3" {...props} />,
  table: ({ node, ...props }) => (
    <div className="jr-table">
      <table {...props} />
    </div>
  ),
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return { title: "Article not found", robots: { index: false } };
  }

  const description = getDescription(blog);
  const url = `/blogs/${slug}`;
  const image = blog.image || "/og-image.jpg";
  const title = blog.seoTitle || blog.title;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: "UniSoft",
      title,
      description,
      images: [image],
      ...(blog.date && { publishedTime: blog.date }),
      ...((blog.updated || blog.date) && {
        modifiedTime: blog.updated || blog.date,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogDetail({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) return notFound();

  const description = getDescription(blog);
  const service = SERVICE_LINKS[blog.category] || SERVICE_LINKS.Company;
  const content = normalizeContent(blog.content);
  const headings = getHeadings(content);
  const theme = getTheme(blog.category);
  const authorName = blog.author || "UniSoft Editorial Team";

  const related = [
    ...blogs.filter((i) => i.slug !== slug && i.category === blog.category),
    ...blogs.filter((i) => i.slug !== slug && i.category !== blog.category),
  ].slice(0, 3);

  const author = blog.author
    ? { type: "Person", name: blog.author }
    : { type: "Organization", name: "UniSoft", url: "https://unisoftpvt.com" };

  return (
    <main className="jr jr-article-page" data-cat={theme}>
      <BlogReadingProgress />

      <SeoSchema
        schema={articleSchema({
          title: blog.title,
          description,
          slug,
          datePublished: blog.date,
          dateModified: blog.updated || blog.date,
          author,
        })}
      />
      <SeoSchema
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
          { name: blog.title, path: `/blogs/${slug}` },
        ])}
      />

      <div className="jr-wrap">
        <nav className="jr-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blogs">Journal</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{blog.category}</span>
        </nav>

        <header className="jr-article-head">
          <p className="jr-eyebrow"><b /> {blog.category}</p>
          <h1>{blog.title}</h1>
          {description && <p className="jr-lede">{description}</p>}

          <div className="jr-byline">
            <div className="jr-avatar" aria-hidden="true">U</div>
            <div>
              <span className="jr-label">Published by</span>
              <strong>{authorName}</strong>
            </div>
            <div>
              <span className="jr-label">Date</span>
              {blog.date ? (
                <time dateTime={blog.date}>{formatDate(blog.date)}</time>
              ) : (
                <strong>UniSoft Journal</strong>
              )}
            </div>
            <div>
              <span className="jr-label">Reading time</span>
              <strong>{getReadTime(blog)}</strong>
            </div>
          </div>
        </header>

        <ArticleArt category={blog.category} slug={blog.slug} className="jr-banner" />

        <div className="jr-layout">
          <article id="article-content">
            <div className="jr-prose blogContent">
              <Markdown
                remarkPlugins={[remarkGfm, remarkBreaks]}
                components={mdComponents}
              >
                {content}
              </Markdown>
            </div>

            <aside className="jr-end">
              <span className="jr-label">Ready for the next step?</span>
              <h2>Let&apos;s turn your ideas into impact.</h2>
              <p>
                Explore our <Link href={service.href}>{service.label}</Link> or{" "}
                <Link href="/quote">request a free consultation</Link>.
              </p>
            </aside>
          </article>

          <aside className="jr-side">
            <BlogToc headings={headings} />

            <div className="jr-side-card">
              <span className="jr-label">Put ideas into action</span>
              <h3>Build something that moves your business forward.</h3>
              <Link href="/contact" className="jr-cta">
                Start a conversation <span className="jr-cta-arrow" aria-hidden="true">↗</span>
              </Link>
            </div>

            <Link href={service.href} className="jr-side-link">
              <span className="jr-label">Explore our expertise</span>
              {service.label} <span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="jr-related" aria-labelledby="jr-rel">
            <div className="jr-lib-head">
              <div>
                <span className="jr-label">Continue exploring</span>
                <h2 id="jr-rel">More ideas to discover<span>.</span></h2>
              </div>
              <Link href="/blogs" className="jr-more">All articles ↗</Link>
            </div>

            <div className="jr-grid jr-grid-related">
              {related.map((item) => (
                <article key={item.slug} className="jr-card" data-cat={getTheme(item.category)}>
                  <Link href={`/blogs/${item.slug}`}>
                    <ArticleArt category={item.category} slug={item.slug} />
                    <div className="jr-card-body">
                      <div className="jr-card-top">
                        <span className="jr-chip">{item.category}</span>
                        <span className="jr-arrow" aria-hidden="true">↗</span>
                      </div>
                      <h3>{item.title}</h3>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        <footer className="jr-foot">
          <Link href="/blogs">← Back to all articles</Link>
          <span>© {new Date().getFullYear()} UniSoft. All rights reserved.</span>
        </footer>
      </div>
    </main>
  );
}
