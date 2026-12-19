import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "../styles/css/all.min.css";
import "../styles/style.css";
import "./globals.css";
import Preloader from "@/components/Preloader";
import PageContainer from "@/components/PageContainer";
import CustomCursor from "@/components/CustomCursor";

export const viewport: Viewport = {
  themeColor: "#0c0c0c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://liden.in"),
  title: {
    default: "Liden: Creative Digital Agency for Meaningful Brand Building",
    template: "%s | Liden",
  },
  description: "Building brands powered by meaningful digital marketing. Liden is a creative digital agency for brand building, web design, content, social media, and wedding stationery.",
  applicationName: "Liden",
  authors: [{ name: "Liden", url: "https://liden.in" }],
  generator: "Next.js",
  keywords: [
    "Liden",
    "Creative Digital Agency",
    "Meaningful Brand Building",
    "Digital Marketing Services",
    "Website Design and Development",
    "Brand Identity",
    "Social Media Marketing",
    "Digital Advertising",
    "TheWeddingProjectByLiden"
  ],
  creator: "Liden",
  publisher: "Liden",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Liden: Creative Digital Agency for Meaningful Brand Building",
    description: "Building brands powered by meaningful digital marketing.",
    url: "https://liden.in",
    siteName: "Liden",
    images: [
      {
        url: "/images/liden/home-about-liden.webp",
        width: 2000,
        height: 1333,
        alt: "Liden: Creative Digital Agency for Meaningful Brand Building",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Liden: Creative Digital Agency for Meaningful Brand Building",
    description: "Building brands powered by meaningful digital marketing.",
    images: ["/images/liden/home-about-liden.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Liden",
    url: "https://liden.in",
    logo: "https://liden.in/favicon.ico",
    image: "https://liden.in/images/liden/home-about-liden.webp",
    description: "Building brands powered by meaningful digital marketing.",
    email: "contact@liden.in",
    telephone: "+91 95819 33288",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/ico" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css?family=Poppins:300,400,450,500,600,700" rel="stylesheet" />
        <link rel="preconnect" href="https://fonts.googleapis.com/" />
        <link rel="preconnect" href="https://fonts.gstatic.com/" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="hidden-ball smooth-scroll rounded-borders hero-below-caption" data-primary-color="#ffba00">
        <main>
          {/* Preloader */}
          <Preloader />

          <div className="cd-index cd-main-content">
            <PageContainer>{children}</PageContainer>
          </div>
        </main>

        <CustomCursor />

        {/* Core & Animation Scripts */}
        <Script src="/js/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/ajax/gsap.min.js" strategy="beforeInteractive" />
        <Script src="/ajax/ScrollTrigger.min.js" strategy="beforeInteractive" />
        <Script src="/ajax/Flip.min.js" strategy="beforeInteractive" />
        <Script src="/ajax/three.min.js" strategy="beforeInteractive" />
        <Script src="/ajax/imagesloaded.pkgd.min.js" strategy="beforeInteractive" />
        <Script src="/ajax/smooth-scrollbar.js" strategy="beforeInteractive" />
        <Script src="/js/clapat.js" strategy="afterInteractive" />
        <Script src="/js/plugins.js" strategy="afterInteractive" />
        <Script src="/js/common.js" strategy="afterInteractive" />
        <Script src="/js/contact.js" strategy="afterInteractive" />
        <Script src="/js/scripts.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
