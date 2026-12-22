import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ramsagar-portfolio-beige.vercel.app"),
  title: "Ramsagar Yadav — Python Developer & Aspiring Data Analyst",
  description:
    "B.Tech CSE (3rd Year) student building real-world web applications, machine learning models, and automated Python systems.",
  keywords: [
    "Ramsagar Yadav",
    "Python Developer",
    "Aspiring Data Analyst",
    "Data Analytics",
    "Machine Learning",
    "Scikit-Learn",
    "B.Tech CSE",
    "Lucknow",
  ],
  openGraph: {
    title: "Ramsagar Yadav — Python Developer & Aspiring Data Analyst",
    description:
      "B.Tech CSE (3rd Year) student building real-world web applications, machine learning models, and automated Python systems.",
    url: "https://ramsagar-portfolio-beige.vercel.app",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ramsagar Yadav Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramsagar Yadav — Python Developer & Aspiring Data Analyst",
    description:
      "B.Tech CSE (3rd Year) student building real-world web applications, machine learning models, and automated Python systems.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0A0A0A] text-white antialiased selection:bg-[#FF5500]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
