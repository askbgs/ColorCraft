import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

// ---- Google Fonts (self-hosted by Next.js for performance) ----
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// ---- SEO metadata ----
export const metadata: Metadata = {
  metadataBase: new URL("https://colorcraftpainting.com"),
  title: "ColorCraft Painting | Premium Residential & Commercial Painting Services",
  description:
    "Transform your home or business with ColorCraft Painting. Premium interior, exterior & commercial painting with flawless finishes, licensed professionals and guaranteed satisfaction. Get a free quote today.",
  keywords: [
    "painting services", "house painting", "commercial painting",
    "interior painting", "exterior painting", "professional painters",
    "wall textures", "waterproof coating", "color consultation",
  ],
  openGraph: {
    type: "website",
    url: "https://colorcraftpainting.com",
    title: "ColorCraft Painting | Premium Painting Services",
    description:
      "Premium residential and commercial painting services with flawless finishes and guaranteed satisfaction. 500+ projects, 10+ years experience.",
    siteName: "ColorCraft Painting",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "ColorCraft Painting — professional painting services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ColorCraft Painting | Premium Painting Services",
    description: "Premium residential & commercial painting with flawless finishes. Get your free quote today.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

// ---- Schema.org LocalBusiness structured data ----
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://colorcraftpainting.com",
  name: "ColorCraft Painting",
  description: "Premium residential and commercial painting services.",
  url: "https://colorcraftpainting.com",
  telephone: "+94771234567",
  email: "hello@colorcraftpainting.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Main Street",
    addressLocality: "Colombo",
    postalCode: "00300",
    addressCountry: "LK",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5", reviewCount: "500" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "16:00" },
  ],
  priceRange: "$$",
  sameAs: [
    "https://facebook.com/colorcraftpainting",
    "https://instagram.com/colorcraftpainting",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
