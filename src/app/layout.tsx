import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";

/* Update SITE_URL to the verified production domain before launch. */
const SITE_URL = "https://spdigital.in";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const TITLE = "SP Digital | Business Growth & Scaling Partner";
const DESCRIPTION =
  "SP Digital helps businesses build smarter, grow stronger and scale further through Strategy, Branding, Development, Growth and Scaling solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "SP Digital",
    "business growth",
    "scaling partner",
    "branding",
    "business strategy",
    "performance marketing",
    "web development",
    "business development",
    "business consulting",
  ],
  authors: [{ name: "SP Digital" }],
  creator: "SP Digital",
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description:
      "Strategy. Branding. Development. Growth. Scaling. Your partner in building, growing and scaling a stronger business.",
    url: "/",
    siteName: "SP Digital",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SP Digital — Build Smarter. Grow Stronger. Scale Further.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Strategy. Branding. Development. Growth. Scaling. Your partner in building, growing and scaling a stronger business.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16697A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable} ${instrument.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
