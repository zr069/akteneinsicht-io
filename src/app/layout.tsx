import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akteneinsicht online beantragen | DR. SARAFI Rechtsanwaltsgesellschaft mbH",
  description:
    "Beantragen Sie Akteneinsicht schnell, sicher und rechtssicher online. Strafverfahren, Behördenakten, DSGVO-Auskunft. Festpreis 107,20 \u20ac.",
  openGraph: {
    title: "Akteneinsicht online beantragen",
    description:
      "Schnell, sicher und rechtssicher \u2013 durch Ihre Rechtsanwaltskanzlei. Festpreis 107,20 \u20ac.",
    url: "https://akteneinsicht.io",
    siteName: "akteneinsicht.io",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${inter.variable} ${merriweather.variable} font-sans antialiased bg-background text-foreground`}
      >
        <AnimatedBackground />
        <Header />
        <main className="min-h-screen relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
