import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import "./globals.css";
import Header from "@/components/nav/Header";
import Footer from "@/components/nav/Footer";
import { MotionProvider } from "@/components/providers/MotionProvider";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteTitle = "Muhammad Ridho — Software Engineer";
const siteDescription =
  "Interactive IDE-themed portfolio of Muhammad Ridho, Full Stack & Mobile Developer. Explore fullstack, frontend, and mobile engineering projects, technical background, and contact channels.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | Muhammad Ridho",
  },
  description: siteDescription,
  keywords: [
    "Muhammad Ridho",
    "Software Engineer",
    "Fullstack Developer",
    "Mobile Developer",
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Muhammad Ridho", url: "https://github.com/edo6661" }],
  creator: "Muhammad Ridho",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    siteName: "Muhammad Ridho Portfolio",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${firaCode.variable} antialiased bg-[#010C15]`}>
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-sm focus:bg-accent-orange focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[#010C15] focus:outline-none focus:ring-2 focus:ring-secondary-white"
          >
            Skip to main content
          </a>
          <div className="min-h-screen flex justify-center items-center p-2 sm:py-4 sm:px-8">
            <div className="min-h-[calc(100vh-1rem)] sm:min-h-[94vh] container bg-primary-dark border border-line rounded-lg flex flex-col text-sm relative">
              <Header />
              <main id="main-content" className="flex-1 flex flex-col">
                {children}
              </main>
              <Footer />
            </div>
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
