import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { blogsData } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Just our thoughts, the things we notice and the stories we feel like sharing!",
};

export default function BlogsPage() {
  return (
    <>
      {/* Hero Section */}
      <div id="hero">
        <div id="hero-styles">
          <div id="hero-caption" className="content-full-width parallax-scroll-caption text-align-center hero-full-caption">
            <div className="inner">
              <h1 className="hero-title caption-timeline generate-spans">
                <span>Blogs</span>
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
              <div id="info-text">Blogs</div>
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
              {blogsData.map((blog, idx) => {
                const isImageLeft = idx % 2 === 0;

                const imageBlock = (
                  <div className={isImageLeft ? "one_half" : "one_half last"}>
                    <Link className="ajax-link" data-type="page-transition" href={`/blogs/${blog.slug}`}>
                      <figure className="has-animation" data-delay="0">
                        <img
                          src={blog.coverImage}
                          alt={blog.coverAlt}
                          style={{ width: "100%", height: "auto", display: "block", borderRadius: "8px" }}
                        />
                      </figure>
                    </Link>
                  </div>
                );

                const contentBlock = (
                  <div className={isImageLeft ? "one_half last" : "one_half"}>
                    <h4 className="has-shuffle">
                      <Link className="ajax-link link" data-type="page-transition" href={`/blogs/${blog.slug}`}>
                        {blog.title}
                      </Link>
                    </h4>
                    <p className="has-opacity" data-delay="0">
                      {blog.excerpt}
                    </p>
                    <div className="button-wrap right button-link has-animation">
                      <div className="icon-wrap parallax-wrap">
                        <div className="button-icon parallax-element">
                          <i className="fa-solid fa-arrow-right"></i>
                        </div>
                      </div>
                      <Link className="ajax-link" data-type="page-transition" href={`/blogs/${blog.slug}`}>
                        <div className="button-text sticky right">
                          <span data-hover="Read More">Read More</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                );

                return (
                  <React.Fragment key={blog.slug}>
                    <div
                      id={blog.slug}
                      className="content-row full row_padding_top row_padding_bottom row_padding_left row_padding_right light-section"
                      data-bgcolor="#ebebeb"
                    >
                      <div className="blog-zig-zag-row">
                        {isImageLeft ? (
                          <>
                            {imageBlock}
                            {contentBlock}
                          </>
                        ) : (
                          <>
                            {contentBlock}
                            {imageBlock}
                          </>
                        )}
                      </div>
                    </div>

                    {idx < blogsData.length - 1 && (
                      <div className="content-row full light-section" data-bgcolor="#ebebeb">
                        <hr className="animated-line has-animation" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Page Navigation */}
        <div id="page-nav" className="move-nav-onload">
          <div className="page-nav-wrap">
            <div className="page-nav-caption nav-full-caption content-full-width text-align-center">
              <div className="inner">
                <Link className="next-ajax-link-page" data-type="page-transition" data-centerline="GO TO" href="/contact">
                  <div className="next-hero-title caption-timeline">
                    <span>Contact</span> <span>Us</span>
                  </div>
                </Link>
                <div className="next-hero-subtitle caption-timeline">
                  <span>The Next Chapter Of Your Brand Starts Here.</span> <span>Say Hello!</span>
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
