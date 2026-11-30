import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AsciiCubesDecor } from "@/components/home/ascii-cubes/AsciiCubesDecor";
import { SiteShell } from "@/components/site-shell";
import { DiceDecorProvider } from "@/components/dice-decor-provider";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

const SITE_SHARE_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Arham Humayun",
  type: "image/png",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arhamhumayun.com"),
  title: {
    default: "Arham Humayun",
    template: "%s | Arham Humayun",
  },
  description: "Full-stack engineer at Paceline. I build AI tools and games.",
  // Static file, not a generated route: link crawlers (X especially) fetch a
  // plain .png reliably.
  openGraph: {
    type: "website",
    siteName: "Arham Humayun",
    locale: "en_US",
    images: [SITE_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [SITE_SHARE_IMAGE],
  },
  // Ties the domain to AdSense for the games on its subdomains. No ads run here.
  other: {
    "google-adsense-account": "ca-pub-4112926561747691",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${ibmPlexMono.variable} ${inter.className} antialiased flex flex-col min-h-screen`}
      >
        <ThemeProvider>
          <DiceDecorProvider>
            <AsciiCubesDecor />
            <SiteShell className="relative z-10">
              <Navbar />
              <main className="flex-grow w-full py-12">{children}</main>
              <Footer />
            </SiteShell>
          </DiceDecorProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
