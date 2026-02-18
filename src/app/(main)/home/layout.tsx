import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'Clinvero provides expert clinical technology solutions, telehealth integration, and health tech consulting to streamline your healthcare operations.',
  openGraph: {
    title: 'Clinvero – Expert Health Tech Solutions',
    description:
      'Streamline your healthcare operations with Clinvero. We deliver clinical technology, telehealth platforms, and data-driven solutions for modern healthcare providers.',
    url: 'https://yourdomain.com/home',
  },
  alternates: {
    canonical: '/home',
  },
};

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
