import "../styles/globals.css";
import type { Metadata } from "next";
import React from "react";
import ClientLayout from './client-layout';
export const metadata: Metadata = {
  title: {
    default: "Clinvero – Multipurpose Business Template",
    template: "%s | Clinvero",
  },
  description:
    "Clinvero is a modern multipurpose business template designed for agencies, startups, and corporate websites. Build a professional online presence with style and performance.",
  openGraph: {
    title: "Clinvero – Multipurpose Business Template",
    description:
      "Explore Clinvero — a powerful multipurpose business template built for modern agencies, startups, and professional brands. Fast, responsive, and easy to customize.",
    url: "https://yourdomain.com",
    siteName: "Clinvero",
    images: [
      {
        url: "/images/meta/main-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Clinvero Business Template Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ClientLayout>{children}</ClientLayout>
    </>
  );
}