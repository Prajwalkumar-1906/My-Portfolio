import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { ChatWidget } from "@/components/ai/ChatWidget";
import { CommandPalette } from "@/components/modals/CommandPalette";
import { EasterEggListener } from "@/components/ui/EasterEggListener";
import { PROFILE, SITE_URL } from "@/data/profile";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL
  },
  title: {
    default: `${PROFILE.fullName} | ${PROFILE.title}`,
    template: `%s | ${PROFILE.fullName}`
  },
  description: PROFILE.summary,
  keywords: [
    "Prajwalkumar Madiwal",
    "Software Engineer",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "ABB Project Intern",
    "RRCE Computer Science",
    "PlaceWise",
    "Chukta",
    "PrepPilot",
    "Generative AI"
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.linkedin }],
  creator: PROFILE.fullName,
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    title: `${PROFILE.fullName} | ${PROFILE.title}`,
    description: PROFILE.summary,
    siteName: `${PROFILE.fullName} Portfolio`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.fullName} — ${PROFILE.title}`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} | ${PROFILE.title}`,
    description: PROFILE.summary,
    images: ["/opengraph-image"]
  },
  robots: {
    index: true,
    follow: true
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  alternateName: "Prajwal",
  jobTitle: PROFILE.title,
  url: SITE_URL,
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Rajarajeswari College of Engineering, Bengaluru"
    },
    {
      "@type": "EducationalOrganization",
      name: "Tungal PU Science College"
    },
    {
      "@type": "EducationalOrganization",
      name: "Sri Sathya Sai Loka Seva Vidya Kendra"
    }
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "India"
  },
  email: `mailto:${PROFILE.email}`,
  sameAs: [
    PROFILE.linkedin,
    PROFILE.github,
    PROFILE.instagram,
    PROFILE.twitter
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable} dark scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="bg-[#141414] text-white selection:bg-[#E50914] selection:text-white min-h-screen relative antialiased font-inter">
        <div className="film-grain" aria-hidden="true" />
        <EasterEggListener />
        <CommandPalette />
        <main className="relative z-10 min-h-screen flex flex-col">
          {children}
        </main>
        <ChatWidget />
      </body>
    </html>
  );
}
