import type { Metadata } from 'next';
import { BLOG_DETAILS } from '@/data/blogDetails';

interface BlogDetailsLayoutProps {
  params: Promise<{
    slug: string;
  }>;
  children: React.ReactNode;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blogDetails = BLOG_DETAILS.find((b) => b.slug === slug);

  if (!blogDetails) {
    return {
      title: 'Blog Post Not Found',
    };
  }

  const plainDescription = blogDetails.content
    ? stripHtml(blogDetails.content).slice(0, 160)
    : '';

  return {
    title: blogDetails.title,
    description: plainDescription,
  };
}

export default async function BlogDetailsLayout({
  children,
  params,
}: BlogDetailsLayoutProps) {
  await params;
  return <>{children}</>;
}
