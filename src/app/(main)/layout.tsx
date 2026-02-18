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