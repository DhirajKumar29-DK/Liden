import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogsData } from "@/data/blogs";

export async function generateStaticParams() {
  return blogsData.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogsData.find((b) => b.slug === slug);
  if (!blog) {
    return { title: "Blog" };
  }
  return {
    title: blog.title,
    description: blog.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = blogsData.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <div id="hero">
        <div id="hero-styles">
          <div id="hero-caption" className="content-full-width parallax-scroll-caption text-align-center">
            <div className="inner">
              <h1 className="hero-title caption-timeline" style={{ fontSize: "calc(1rem + 2.6vw)", lineHeight: "calc(1.2rem + 3vw)" }}>
                <span>{blog.title}</span>
              </h1>
              <div className="hero-subtitle caption-timeline onload-shuffle">
                <span>Just our thoughts, the things we notice</span> <span>and the stories we feel like sharing!</span>
              </div>
            </div>
          </div>
          <div id="hero-footer" className="has-border">
            <div className="hero-footer-left">
              <div className="button-wrap left scroll-down">
                <div className="icon-wrap parallax-wrap">
                  <div className="button-icon parallax-element">
                    <i className="fa-solid fa-arrow-down"></i>
                  </div>
                </div>
                <div className="button-text sticky left">
                  <span data-hover="Scroll to Explore">Scroll to Explore</span>
                </div>
              </div>
            </div>
            <div className="hero-footer-right">
              <Link className="ajax-link link" data-type="page-transition" href="/blogs">
                <span>All Blogs</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* /Hero Section */}

      {/* Main Content */}
      <div id="main-content">
        <div id="main-page-content">
          <div id="itemsWrapperLinks">
            <div id="itemsWrapper" className="webgl-fitthumbs fx-one">
              {/* Row - Clipped Cover Image */}
              <div className="content-row light-section" data-bgcolor="#ebebeb">
                <div className="clipped-image-wrapper">
                  <div className="clipped-image-pin">
                    <div className="clipped-image" style={{ filter: "none", backgroundColor: blog.coverBgColor }}>
                      <img src={blog.coverImage} alt={blog.coverAlt} style={{ objectFit: "contain" }} />
                      <div className="clipped-image-gradient"></div>
                    </div>
                  </div>
                  <div className="clipped-image-content">
                    <hr /><hr /><hr /><hr /><hr /><hr /><hr /><hr /><hr /><hr /><hr />
                  </div>
                </div>
              </div>
              {/* /Row */}

              <div className="content-row small row_padding_top row_padding_bottom light-section" data-bgcolor="#ebebeb">
                {blog.introParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? "bigger has-opacity" : "has-opacity"} data-delay={idx * 50}>
                    {paragraph}
                  </p>
                ))}

                {blog.leadQuestion && (
                  <>
                    <hr />
                    <p className="bigger has-opacity" data-delay="100">
                      {blog.leadQuestion}
                    </p>
                  </>
                )}

                <hr />

                {blog.sections.map((section, idx) => (
                  <div key={idx} style={{ marginBottom: "30px" }}>
                    {section.heading && <h4>{section.heading}</h4>}
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                ))}

                {blog.closingParagraph && (
                  <>
                    <hr />
                    <p>{blog.closingParagraph}</p>
                  </>
                )}

                <hr className="animated-line has-animation" />
                <hr />

                <p className="bigger">
                  {blog.ctaHeading}
                  <br />
                  <a className="link" href="tel:+919581933288">
                    +91 95819 33288
                  </a>{" "}
                  |{" "}
                  <a className="link" href="mailto:contact@liden.in">
                    contact@liden.in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Page Navigation */}
        <div id="page-nav" className="move-nav-onload">
          <div className="page-nav-wrap">
            <div className="page-nav-caption nav-full-caption content-full-width text-align-center">
              <div className="inner">
                <Link
                  className="next-ajax-link-page"
                  data-type="page-transition"
                  data-centerline="NEXT"
                  href={`/blogs/${blog.nextBlogSlug}`}
                >
                  <div className="next-hero-title caption-timeline">
                    <span>Next</span> <span>Blog</span>
                  </div>
                </Link>
                <div className="next-hero-subtitle caption-timeline">
                  <span>{blog.nextBlogTitle}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* /Page Navigation */}
      </div>
      {/* /Main Content */}
    </>
  );
}
