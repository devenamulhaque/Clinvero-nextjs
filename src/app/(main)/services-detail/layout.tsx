import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Services Detail',
  description:
    'Learn more about our services and how we can help you achieve your goals.',
};

export default function ServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
