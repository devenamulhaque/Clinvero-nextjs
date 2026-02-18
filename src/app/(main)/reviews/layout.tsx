import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Reviews',
  description:
    'Read reviews from our satisfied clients and see how Clinvero has helped them achieve their goals.',
};

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
