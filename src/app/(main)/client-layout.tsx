'use client';

import HeaderFooterWrapper from "@/components/Layouts/HeaderFooterWrapper";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  
  return <HeaderFooterWrapper>{children}</HeaderFooterWrapper>;
}
