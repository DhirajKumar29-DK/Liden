import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Liden’s story began in 2020, as a dream shared among friends who believed that together, they could create something special.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <div id="hero" className="has-image autoscroll">
        <div id="hero-styles">
          <div id="hero-caption" className="content-full-width parallax-scroll-caption text-align-center">
            <div className="inner">
              <h1 className="hero-title caption-timeline generate-spans">
                <span>About</span> <span>Liden</span>
              </h1>
              <div className="hero-subtitle caption-timeline onload-shuffle">
                <span>The work is only half the story.</span> <span>Come, meet the other half.</span>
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
                <div id="info-text">About Liden</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="hero-image-wrapper" className="change-header-color hero-pixels-cover parallax-scroll-image">
        <div id="hero-background-layer" className="parallax-scroll-image">
          <div id="hero-bg-image" style={{ backgroundImage: "url(/images/liden/home-about-liden.webp)" }}></div>
        </div>
      </div>
      {/* /Hero Section */}

      {/* Main Content */}
      <div id="main-content">
        <div id="main-page-content">
          <div id="itemsWrapperLinks">
            <div id="itemsWrapper" className="webgl-fitthumbs fx-one">

              {/* Row - About Liden (Pinned Left + Scrolling Story) */}
              <div className="content-row full row_padding_top row_padding_bottom row_padding_left row_padding_right light-section" data-bgcolor="#ebebeb">
                <div className="pinned-section">
                  <div className="pinned-element left">
                    <h2 className="has-shuffle">About Liden</h2>
                    <p className="bigger">
                      The work is only half the story. Come, meet the other half.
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
                          <span data-hover="Our Services">Our Services</span>
                        </div>
                      </Link>
                    </div>
                  </div>

                  <div className="scrolling-element right">
                    <p>
                      Liden’s story began in 2020, as a dream shared among friends who believed that together, they could create something special. What began as a creative content marketing agency gradually unfolded into a full-fledged digital marketing agency.
                    </p>
                    <hr />
                    <hr className="animated-line has-animation" />
                    <hr />
                    <p>
                      By 2024, our journey lead us to unexpected chapters with #TheWeddingProjectByLiden, where we celebrated love stories through wedding stationery and social media. Over the years, much like our craft, the team too, has evolved in shape and spirit. Liden is now 30+ projects wise and powered by a fully remote team spread across India.
                    </p>
                    <hr />
                    <hr className="animated-line has-animation" />
                    <hr />
                    <p>
                      Why do clients choose us? Because we don’t just chase numbers. With a smaller, curated client roster, we say “no” when we need to, so that the brands we do say “yes” to get our best. We focus on giving brands a steady heartbeat; strategising, writing and designing in a way that makes people feel something, because ultimately, what resonates today is what’s remembered tomorrow!
                    </p>
                  </div>
                </div>
              </div>
              {/* /Row */}

              {/* Row - Milestones Flex Lists */}
              <div className="content-row full row_padding_left row_padding_right row_padding_bottom text-align-center light-section" data-bgcolor="#ebebeb">
                <ul className="flex-lists-wrapper">
                  <li className="flex-list link has-animation">
                    <span className="flex-list-left">2020</span>
                    <span className="flex-list-center">Creative Content Marketing Agency to Full-Fledged Digital Marketing Agency</span>
                    <span className="flex-list-right">Story Began</span>
                  </li>
                  <li className="flex-list link has-animation">
                    <span className="flex-list-left">2024</span>
                    <span className="flex-list-center">#TheWeddingProjectByLiden — Wedding Stationery &amp; Social Media</span>
                    <span className="flex-list-right">Milestone</span>
                  </li>
                  <li className="flex-list link has-animation">
                    <span className="flex-list-left">30+ Projects</span>
                    <span className="flex-list-center">Powered by a fully remote team spread across India</span>
                    <span className="flex-list-right">Across India</span>
                  </li>
                </ul>
              </div>
              {/* /Row */}

              {/* Row - What Does Liden Mean? (Dark Contrast Band) */}
              <div className="content-row full row_padding_top row_padding_bottom row_padding_left row_padding_right dark-section" data-bgcolor="#0c0c0c">
                <div className="one_third">
                  <h2 className="has-shuffle">What Does Liden Mean?</h2>
                </div>
                <div className="two_third last">
                  <blockquote className="has-shuffle" style={{ marginBottom: 0 }}>
                    We often get asked, “What does Liden mean?” Liden comes from the Ao language, spoken by the Ao tribe of Nagaland. It refers to the path that begins at the gateway or entrance of a village. With one of our co-founders belonging to the Ao tribe, the name holds a special meaning for us. For us, Liden is about crossing that threshold; leaving the familiar behind and stepping into a world of possibilities and what comes next.
                  </blockquote>
                </div>
              </div>
              {/* /Row */}

              {/* Row - Core Team */}
              <div className="content-row full row_padding_top row_padding_bottom row_padding_left row_padding_right light-section" data-bgcolor="#ebebeb">
                <div className="team-wrapper-grid">
                  <div className="team-intro-grid">
                    <h1 className="has-shuffle">Core Team</h1>
                  </div>

                  <ul className="team-members-grid">
                    <li>
                      <div className="team-member-inner">
                        <Link className="ajax-link" data-centerline="Hello" data-type="page-transition" href="/contact">
                          <div className="team-member-image pixels-cover">
                            <img alt="T Takuangla Jamir" src="/images/team1.jpg" />
                          </div>
                        </Link>
                        <div className="team-member-caption">
                          <span>T Takuangla Jamir</span>
                          <span>Co-founder &amp; Managing Partner</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="team-member-inner">
                        <Link className="ajax-link" data-centerline="Hello" data-type="page-transition" href="/contact">
                          <div className="team-member-image pixels-cover">
                            <img alt="Keerthana B" src="/images/team2.jpg" />
                          </div>
                        </Link>
                        <div className="team-member-caption">
                          <span>Keerthana B</span>
                          <span>Co-founder &amp; Head of Content</span>
                        </div>
                      </div>
                    </li>
                  </ul>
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
                <Link className="next-ajax-link-page" data-type="page-transition" data-centerline="GO TO" href="/services">
                  <div className="next-hero-title caption-timeline">
                    <span>Our</span> <span>Services</span>
                  </div>
                </Link>
                <div className="next-hero-subtitle caption-timeline">
                  <span>Discover how we weave creative storytelling</span> <span>with data-driven performance!</span>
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
