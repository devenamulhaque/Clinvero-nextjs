import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Discover Clinvero suite of integrated health technology solutions. We meet clinical excellence with intelligent systems, and innovative solutions.',
};

export default function ServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
