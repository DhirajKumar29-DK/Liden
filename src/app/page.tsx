import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div id="hero">
        <div id="hero-styles">
          <div id="hero-caption" className="content-full-width parallax-scroll-caption text-align-center hero-full-caption landing-page-title">
            <div className="inner">
              <h1 className="hero-title caption-timeline">
                <span>Liden</span>
              </h1>

              <div className="hero-subtitle caption-timeline onload-shuffle">
                <span>Building brands powered by</span> <span>meaningful digital marketing</span>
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
              <Link className="ajax-link link" data-type="page-transition" href="/about">
                <span>More About Us</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* /Hero Section */}

      {/* Main Content */}
      <div id="main-content">
        {/* Main Page Content */}
        <div id="main-page-content">
          {/* Fit Thumb Screen Effects */}
          <div id="itemsWrapperLinks">
            <div id="itemsWrapper" className="webgl-fitthumbs fx-one">
              {/* ClaPat Portfolio Grid */}
              <div className="showcase-portfolio expand-grid filp-grid">
                {/* Card 01 - Digital Marketing Services */}
                <div className="clapat-item not-expanded">
                  <div className="slide-inner trigger-item" data-centerline="OPEN">
                    <div className="img-mask pixels-cover">
                      <Link className="slide-link" data-type="page-transition" href="/services"></Link>
                      <div className="section-image trigger-item-link">
                        <img src="/images/liden/services-digital-wings.webp" className="item-image grid__item-img" alt="Digital Marketing Services" />
                      </div>
                      <img src="/images/liden/services-digital-wings.webp" className="grid__item-img grid__item-img--large" alt="Digital Marketing Services" />
                    </div>
                    <div className="slide-caption trigger-item-link-secondary">
                      <div className="slide-title">
                        <span>Digital Marketing Services</span>
                      </div>
                      <div className="slide-date">
                        <span>Services</span>
                      </div>
                      <div className="slide-cat">
                        <span>Our Digital Marketing Services</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 02 - About Us */}
                <div className="clapat-item expanded">
                  <div className="slide-inner trigger-item" data-centerline="OPEN">
                    <div className="img-mask pixels-cover">
                      <Link className="slide-link" data-type="page-transition" href="/about"></Link>
                      <div className="section-image trigger-item-link">
                        <img src="/images/liden/home-about-liden.webp" className="item-image grid__item-img" alt="About Us" />
                      </div>
                      <img src="/images/liden/home-about-liden.webp" className="grid__item-img grid__item-img--large" alt="About Us" />
                    </div>
                    <div className="slide-caption trigger-item-link-secondary">
                      <div className="slide-title">
                        <span>About Us</span>
                      </div>
                      <div className="slide-date">
                        <span>Liden</span>
                      </div>
                      <div className="slide-cat">
                        <span>About Us</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 03 - Wedding Projects */}
                <div className="clapat-item not-expanded">
                  <div className="slide-inner trigger-item" data-centerline="OPEN">
                    <div className="img-mask pixels-cover">
                      <Link className="slide-link" data-type="page-transition" href="/services/wedding-projects"></Link>
                      <div className="section-image trigger-item-link">
                        <img src="/images/03hero.jpg" className="item-image grid__item-img" alt="Wedding Projects" />
                      </div>
                      <img src="/images/03hero.jpg" className="grid__item-img grid__item-img--large" alt="Wedding Projects" />
                    </div>
                    <div className="slide-caption trigger-item-link-secondary">
                      <div className="slide-title">
                        <span>Wedding Projects</span>
                      </div>
                      <div className="slide-date">
                        <span>#TheWeddingProjectByLiden</span>
                      </div>
                      <div className="slide-cat">
                        <span>Services</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* /ClaPat Portfolio Grid */}

              {/* Row - Explore Blogs / Services CTA */}
              <div className="content-row small text-align-center light-section" data-bgcolor="#ebebeb">
                <hr />
                <hr />
                <hr />
                <p className="bigger has-shuffle no-margins">Just our thoughts, the things we notice and the stories we feel like sharing!</p>
                <hr />
                <div className="button-box has-animation" data-delay="100">
                  <div className="clapat-button-wrap parallax-wrap hide-ball">
                    <div className="clapat-button parallax-element">
                      <div className="button-border rounded parallax-element-second">
                        <Link className="ajax-link" data-type="page-transition" href="/blogs">
                          <span data-hover="Read Blogs">Read Blogs</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* /Row */}
            </div>
          </div>
          {/* Fit Thumb Screen Effects */}
        </div>
        {/* /Main Page Content */}

        {/* Page Navigation */}
        <div id="page-nav" className="move-nav-onload">
          <div className="page-nav-wrap">
            <div className="page-nav-caption nav-full-caption content-full-width text-align-center">
              <div className="inner">
                <Link className="next-ajax-link-page" data-type="page-transition" data-centerline="GO TO" href="/about">
                  <div className="next-hero-title caption-timeline">
                    <span>About</span> <span>Liden</span>
                  </div>
                </Link>
                <div className="next-hero-subtitle caption-timeline">
                  <span>The work is only half the story.</span> <span>Come, meet the other half.</span>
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
