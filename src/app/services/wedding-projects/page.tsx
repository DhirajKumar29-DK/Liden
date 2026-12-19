import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "#TheWeddingProjectByLiden",
  description: "Thoughtful, bespoke design for weddings and events that reflect your story and style.",
};

export default function WeddingProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <div id="hero" className="has-image autoscroll">
        <div id="hero-styles">
          <div id="hero-caption" className="content-full-width parallax-scroll-caption text-align-center">
            <div className="inner">
              <h1
                className="hero-title caption-timeline generate-spans"
                style={{ overflowWrap: "anywhere", wordBreak: "break-word" }}
              >
                <span>#TheWeddingProjectByLiden</span>
              </h1>
              <div className="hero-subtitle caption-timeline onload-shuffle">
                <span>Thoughtful, bespoke design for weddings and events</span> <span>that reflect your story and style.</span>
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
                <div id="info-text">Wedding Projects</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="hero-image-wrapper" className="change-header-color hero-pixels-cover parallax-scroll-image">
        <div id="hero-background-layer" className="parallax-scroll-image">
          <div id="hero-bg-image" style={{ backgroundImage: "url(/images/03hero.jpg)" }}></div>
        </div>
      </div>
      {/* /Hero Section */}

      {/* Main Content */}
      <div id="main-content">
        <div id="main-page-content">
          <div id="itemsWrapperLinks">
            <div id="itemsWrapper" className="webgl-fitthumbs fx-one">
              {/* Row - #TheWeddingProjectByLiden */}
              <div className="content-row full row_padding_top row_padding_bottom row_padding_left row_padding_right light-section" data-bgcolor="#ebebeb">
                <div className="one_third">
                  <h4 className="has-shuffle" style={{ overflowWrap: "anywhere", wordBreak: "break-word" }}>
                    #TheWeddingProjectByLiden
                  </h4>
                  <p className="has-opacity" data-delay="0">
                    Thoughtful, bespoke design for weddings and events that reflect your story and style.
                  </p>
                </div>

                <div className="two_third last">
                  <p className="bigger has-opacity" data-delay="0">
                    Our wedding stationery has travelled across Oman, Kuwait, Thailand, Egypt and beyond, bringing the soul of each destination into every invitation, save-the-date, wedding logo, itinerary and event detail we create. We love capturing the colours, culture, landscapes and little nuances of a place, so that guests can begin experiencing the destination even before they board their flights.
                  </p>
                  <hr />
                  <p className="bigger has-opacity" data-delay="100">
                    But the heart of our work is always the couple. Sometimes, a concept begins with something deeply personal, like a custom wedding logo inspired by a couple’s long-distance journey or a uniquely planned Olympics-themed prewedding stationery. Sometimes, it is a shared memory, a favourite place, a family tradition or a tiny detail that holds a world of meaning for them.
                  </p>
                  <hr />
                  <div className="button-wrap right button-link has-animation">
                    <div className="icon-wrap parallax-wrap">
                      <div className="button-icon parallax-element">
                        <i className="fa-solid fa-arrow-right"></i>
                      </div>
                    </div>
                    <Link className="ajax-link" data-type="page-transition" href="/services">
                      <div className="button-text sticky right">
                        <span data-hover="Our Digital Marketing Services">Our Digital Marketing Services</span>
                      </div>
                    </Link>
                  </div>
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
