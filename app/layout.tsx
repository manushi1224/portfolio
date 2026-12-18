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
  description:
    "Full-stack developer with 3 years of experience building production web apps, Go backend services, and AI/RAG-powered systems.",
  keywords: [
    "Manushi Oza",
    "Full-Stack Developer",
    "TypeScript",
    "React",
    "Next.js",
    "Go",
    "RAG",
    "Semantic Search",
  ],
  openGraph: {
    title: "Manushi Oza — Full-Stack Developer",
    description:
      "Full-stack developer building production web applications, Go services, and AI-powered search systems.",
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
        className={`${outfit.variable} ${dmSans.variable} ${spaceMono.variable} bg-white font-sans text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
