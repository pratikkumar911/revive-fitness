import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "./site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Revive Fitness | Gym, Classes & Training in Jharsuguda",
  description: "Revive Fitness in Jharsuguda, Odisha offers modern equipment, expert coaching, strength and HYROX training, group classes, and flexible plans. Join today.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Revive Fitness | Gym, Classes & Training in Jharsuguda",
    description: "Modern equipment, expert coaching, strength and HYROX training, group classes, and flexible plans in Jharsuguda, Odisha.",
    siteName: "Revive Fitness Club",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Revive Fitness gym in Jharsuguda, Odisha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Revive Fitness | Gym, Classes & Training in Jharsuguda",
    description: "Modern equipment, expert coaching, strength and HYROX training, group classes, and flexible plans in Jharsuguda, Odisha.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "UVUJBgpCcXIsRO6Y1jy_hJp9pSde1QyNi10Rj9YFEYg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gymJsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: "Revive Fitness Club",
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    hasMap: "https://maps.app.goo.gl/n9Qz8grsJJ6BsuUV6",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jharsuguda",
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
    openingHours: "Mo-Sa 05:00-22:00",
    sameAs: ["https://www.instagram.com/revive_fitness_club_/"],
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(gymJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
