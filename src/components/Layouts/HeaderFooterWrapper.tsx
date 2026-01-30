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
      {/* {!isComingSoonPage && !isInvoice && <Header />}
      {children}
      {!isComingSoonPage && !isInvoice && <Footer />} */}

      <Header />
        {children}
      <Footer />
    </>
  );
}
