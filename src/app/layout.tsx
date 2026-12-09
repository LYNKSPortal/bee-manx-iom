import type { Metadata } from "next";
import localFont from "next/font/local";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { BasketProvider } from "@/lib/basket";

const dalelands = localFont({
  src: [
    { path: "../fonts/dalelands-regular.otf", weight: "400", style: "normal" },
    { path: "../fonts/dalelands-bold.otf", weight: "700", style: "normal" },
    { path: "../fonts/dalelands-italic.otf", weight: "400", style: "italic" },
    { path: "../fonts/dalelands-bold-italic.otf", weight: "700", style: "italic" },
  ],
  variable: "--font-dalelands",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.beemanx.im"), // TODO: confirm final domain
  title: {
    default: "Bee Manx | Beekeeping Supplies on the Isle of Man",
    template: "%s | Bee Manx",
  },
  description:
    "Bee Manx supplies quality beehives, protective clothing, tools, honey jars and beekeeping essentials to beginners and experienced beekeepers across the Isle of Man.",
  keywords: [
    "beekeeping supplies Isle of Man",
    "beekeeping equipment Isle of Man",
    "beehives Isle of Man",
    "Bee Manx",
    "honey jars Isle of Man",
    "bee removal Isle of Man",
  ],
  openGraph: {
    type: "website",
    siteName: "Bee Manx",
    locale: "en_GB",
    title: "Bee Manx | Beekeeping Supplies on the Isle of Man",
    description:
      "Quality beekeeping supplies for beginners and experienced beekeepers across the Isle of Man.",
    images: [{ url: "/images/logo.jpg", width: 2000, height: 692, alt: "Bee Manx" }],
  },
  icons: { icon: "/images/bee.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${dalelands.variable} ${nunitoSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <BasketProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </BasketProvider>
      </body>
    </html>
  );
}
