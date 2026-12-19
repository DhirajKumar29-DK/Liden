import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Our Digital Marketing Services and #TheWeddingProjectByLiden — creative storytelling with data-driven performance.",
};

const digitalMarketingServices = [
  {
    title: "1. Website Design, Development & Management",
    items: [
      "Website UI UX design",
      "Responsive, mobile-friendly development",
      "E-commerce & CMS solutions (Shopify, WordPress, etc.)",
      "HRMS Solutions, ERP and CRM",
      "Website performance optimisation",
    ],
  },
  {
    title: "2. Website Content & Copywriting",
    items: [
      "SEO-optimised website copy",
      "Engaging blogs & articles",
      "Landing page & sales copy",
      "Product descriptions & service pages",
    ],
  },
  {
    title: "3. Brand Identity & Collateral",
    items: [
      "Logo design & brand guidelines",
      "Business cards, brochures & flyers",
      "Pitch decks & corporate presentations",
      "Packaging & merchandise design",
    ],
  },
  {
    title: "4. Social Media Marketing & Management",
    items: [
      "Content creation (Posts, reels, carousels, stories)",
      "Platform management (Instagram, Facebook, LinkedIn, X, YouTube, Quora, Reddit)",
      "Community engagement & growth strategies",
      "Influencer collaborations & partnerships",
    ],
  },
  {
    title: "5. Digital Advertising & Performance Marketing",
    items: [
      "Google Ads (Search, Display, YouTube)",
      "Meta Ads (Facebook & Instagram)",
      "LinkedIn & X advertising",
      "Conversion rate optimisation (CRO) & retargeting",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <div id="hero" className="has-image autoscroll">
        <div id="hero-styles">
          <div id="hero-caption" className="content-full-width parallax-scroll-caption text-align-center">
            <div className="inner">
              <h1 className="hero-title caption-timeline generate-spans">
                <span>Our</span> <span>Services</span>
              </h1>
              <div className="hero-subtitle caption-timeline onload-shuffle">
                <span>Discover how we weave creative storytelling</span> <span>with data-driven performance!</span>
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
                <div id="info-text">Our Digital Marketing Services</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="hero-image-wrapper" className="change-header-color hero-pixels-cover parallax-scroll-image">
        <div id="hero-background-layer" className="parallax-scroll-image">
          <div id="hero-bg-image" style={{ backgroundImage: "url(/images/liden/services-digital-wings.webp)" }}></div>
        </div>
      </div>
      {/* /Hero Section */}

      {/* Main Content */}
      <div id="main-content">
        <div id="main-page-content">
          <div id="itemsWrapperLinks">
            <div id="itemsWrapper" className="webgl-fitthumbs fx-one">
              {/* Row - Our Digital Marketing Services */}
              <div id="digital-marketing-services" className="content-row full row_padding_top row_padding_bottom row_padding_left row_padding_right light-section" data-bgcolor="#ebebeb">
                <div className="one_third">
                  <h4 className="has-shuffle">Our Digital Marketing Services</h4>
                  <p className="has-opacity" data-delay="0">
                    Discover how we weave creative storytelling with data-driven performance!
                  </p>
                  <hr />
                  <figure className="has-animation" data-delay="100">
                    <img
                      src="/images/liden/services-digital-wings.webp"
                      alt="Our Digital Marketing Services"
                      style={{ borderRadius: "8px" }}
                    />
                  </figure>
                </div>

                <div className="two_third last">
                  <dl className="accordion bigger-acc">
                    {digitalMarketingServices.map((service) => (
                      <React.Fragment key={service.title}>
                        <dt>
                          <span className="link">
                            <div>{service.title}</div>
                          </span>
                          <div className="acc-icon-wrap parallax-wrap">
                            <div className="acc-button-icon parallax-element">
                              <i className="fa-solid fa-angle-right"></i>
                            </div>
                          </div>
                        </dt>
                        <dd className="accordion-content">
                          <ul>
                            {service.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </dd>
                      </React.Fragment>
                    ))}
                  </dl>
                </div>
              </div>
              {/* /Row */}

              <div className="content-row full light-section" data-bgcolor="#ebebeb">
                <hr className="animated-line has-animation" />
              </div>

              {/* Row - #TheWeddingProjectByLiden */}
              <div id="the-wedding-project-by-liden" className="content-row full row_padding_top row_padding_bottom row_padding_left row_padding_right light-section" data-bgcolor="#ebebeb">
                <div className="one_third">
                  <h4 className="has-shuffle">Wedding Projects</h4>
                  <p className="has-opacity" data-delay="0">
                    Thoughtful, bespoke design for weddings and events that reflect your story and style.
                  </p>
                  <hr />
                  <Link className="ajax-link" data-type="page-transition" href="/services/wedding-projects">
                    <figure className="has-animation" data-delay="100">
                      <img
                        src="/images/03hero.jpg"
                        alt="Wedding Projects - #TheWeddingProjectByLiden"
                        style={{ borderRadius: "8px" }}
                      />
                    </figure>
                  </Link>
                </div>

                <div className="two_third last">
                  <dl className="accordion bigger-acc">
                    <dt>
                      <span className="link">
                        <div style={{ maxWidth: "100%", overflowWrap: "anywhere", wordBreak: "break-word" }}>
                          #TheWeddingProjectByLiden
                        </div>
                      </span>
                      <div className="acc-icon-wrap parallax-wrap">
                        <div className="acc-button-icon parallax-element">
                          <i className="fa-solid fa-angle-right"></i>
                        </div>
                      </div>
                    </dt>
                    <dd className="accordion-content">
                      <p>
                        Our wedding stationery has travelled across Oman, Kuwait, Thailand, Egypt and beyond, bringing the soul of each destination into every invitation, save-the-date, wedding logo, itinerary and event detail we create. We love capturing the colours, culture, landscapes and little nuances of a place, so that guests can begin experiencing the destination even before they board their flights.
                      </p>
                      <hr />
                      <p>
                        But the heart of our work is always the couple. Sometimes, a concept begins with something deeply personal, like a custom wedding logo inspired by a couple’s long-distance journey or a uniquely planned Olympics-themed prewedding stationery. Sometimes, it is a shared memory, a favourite place, a family tradition or a tiny detail that holds a world of meaning for them.
                      </p>
                    </dd>
                  </dl>
                </div>
              </div>
              {/* /Row */}
            </div>
          </div>
        </div>

        {/* Page Navigation */}
        <div id="page-nav" className="move-nav-onload">
          <div className="page-nav-wrap">
            <div className="page-nav-caption nav-full-caption content-full-width text-align-center">
              <div className="inner">
                <Link className="next-ajax-link-page" data-type="page-transition" data-centerline="GO TO" href="/blogs">
                  <div className="next-hero-title caption-timeline">
                    <span>Our</span> <span>Blogs</span>
                  </div>
                </Link>
                <div className="next-hero-subtitle caption-timeline">
                  <span>Just our thoughts, the things we notice</span> <span>and the stories we feel like sharing!</span>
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
