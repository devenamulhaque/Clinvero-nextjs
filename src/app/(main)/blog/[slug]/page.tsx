import React from "react";
import { notFound } from "next/navigation";
import { BLOG_DETAILS } from "@/data/blogDetails";
import { FEATURED_BLOGS, LATEST_NEWS } from "@/data/blogData";
import BlogDetailContent from "@/components/blog/BlogDetailContent";

const ALL_BLOGS = [...FEATURED_BLOGS, ...LATEST_NEWS];

interface BlogDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: BlogDetailsPageProps) {
  const { slug } = await params;

  const blog = BLOG_DETAILS.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = ALL_BLOGS.filter(
    (item) => item.category === blog.category && item.slug !== slug
  ).slice(0, 3);

  return <BlogDetailContent blog={blog} relatedBlogs={relatedBlogs} />;
}
