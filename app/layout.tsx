import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dari | Frontend Engineer",
    template: "%s | Dari",
  },
  description:
    "Specializing in high-performance Next.js and React applications.",
    icons: { icon: "/myself.png" },
    keywords: [
      "Frontend Engineer",
      "React Developer",
      "Next.js Developer",
      "Tailwind CSS",
      "Framer Motion",
      "Web Development",
      "Portfolio",
    ],
    authors: [{ name: "Dari" }],
    creator: "Dari",
    twitter: {
      card: "summary_large_image",
      title: "Dari | Frontend Engineer",
      description: "Frontend Engineer specializing in Next.js and Framer Motion.",
      images: ["/myself.png"],
      creator: "@meme_gems", // Optional
    },
    // openGraph: {
    //   type: "website",
    //   locale: "en_US",
    //   url: "https://your-portfolio-link.vercel.app", // Replace with your actual URL
    //   title: "Dari | Frontend Engineer",
    //   description: "Building modern, high-performance web experiences with Next.js and Framer Motion.",
    //   siteName: "Dari Portfolio",
    //   images: [
    //     {
    //       url: "/ogImage.png", // Create a 1200x630 image and put it in /public
    //       width: 1200,
    //       height: 630,
    //       alt: "Dari Portfolio Preview",
    //     },
    //   ],
    // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
