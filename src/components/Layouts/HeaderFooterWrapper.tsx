'use client';
import React from 'react';
import Header from '@/components/Layouts/header/Header';
import Footer from '@/components/Layouts/Footer';

export default function HeaderFooterWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
//   const pathname = usePathname();

//   const isComingSoonPage = pathname === '/coming-soon';
//   const isInvoice = pathname === '/invoice';

  return (
    <>
      <Header />
      {/* Spacer so content is not hidden under fixed header (matches header height) */}
      <main className="pt-[90px]">
        {children}
      </main>
      <Footer />
    </>
  );
}
