import type { Metadata } from "next";
import { Outfit, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Manushi Oza — Full-Stack Developer",
  description: "Full-stack developer specializing in modern web applications. Explore my work, experience, and tech stack.",
  keywords: ["developer", "portfolio", "full-stack", "React", "Next.js"],
  openGraph: {
    title: "Manushi Oza",
    description: "Full-stack developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${dmSans.variable} ${spaceMono.variable} bg-white font-sans text-gray-900 scroll-smooth`}
      >
        {children}
      </body>
    </html>
  );
}
