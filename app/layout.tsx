import { Suspense } from "react";
import AuthNavigation from "@/components/AuthNavigation";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description: "View, create, manage and print sacrament meeting programs.",
  openGraph: {
    title: "Sacrament Meeting Planner",
    description: "Plan and organize sacrament meeting programs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.className} flex min-h-screen flex-col bg-gray-50 text-gray-900`}>
        <Header />
        <div className="flex justify-end px-6 py-3 print:hidden">
          <Suspense fallback={<span>Loading...</span>}>
            <AuthNavigation />
          </Suspense>
        </div>
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}


