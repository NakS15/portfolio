import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site.config";
import { ToastProvider } from "@/components/Toaster";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nakulbukkawar-portfolio.vercel.app";
const title = `${site.name} · ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title,
    description: site.description,
    type: "profile",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#11100d",
};

// Runs before paint: applies the saved theme (dark by default) and marks JS as
// available so progressive animations can start from their initial state.
const themeScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem("theme");d.classList.toggle("dark",t!=="light");d.classList.add("js");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"#f3f0e8":"#11100d")}catch(e){}})();`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Full Stack Developer",
  worksFor: { "@type": "Organization", name: site.experience[0].company },
  address: { "@type": "PostalAddress", addressLocality: "Nagpur", addressCountry: "IN" },
  email: `mailto:${site.email}`,
  url: siteUrl,
  sameAs: site.socials.filter((s) => s.key !== "email").map((s) => s.href),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-[100dvh] bg-paper font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only z-[100] bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
