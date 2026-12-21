import type { Metadata, Viewport } from "next";
import {
  Bodoni_Moda,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SHAURYA KUNDAN — Developer & Problem Solver",
  description:
    "Cinematic monochrome portfolio of Shaurya Kundan. Developer & Problem Solver turning complexity into code through interactive 3D web experiences and scalable engineering.",
  keywords: [
    "Shaurya Kundan",
    "Developer & Problem Solver",
    "Three.js",
    "Next.js",
    "Creative Developer",
    "Portfolio",
  ],
  openGraph: {
    title: "SHAURYA KUNDAN — Developer & Problem Solver",
    description:
      "Cinematic monochrome portfolio of Shaurya Kundan. Turning complexity into code through full-stack engineering and interactive 3D web experiences.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "SHAURYA KUNDAN — Developer & Problem Solver",
    description:
      "Cinematic monochrome portfolio of Shaurya Kundan. Turning complexity into code.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bodoniModa.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-[#050505] text-[#F5F5F5]`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#050505] text-[#F5F5F5] antialiased selection:bg-[#F5F5F5] selection:text-[#050505]"
      >
        {/* Persistent monochrome film grain overlay */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[90] opacity-[0.032] mix-blend-screen"
        />
        {children}
      </body>
    </html>
  );
}
