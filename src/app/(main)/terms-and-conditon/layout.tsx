import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Read our terms and conditions for using Clinvero services and ensuring a secure and compliant experience.',
};

export default function TermsAndConditionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
