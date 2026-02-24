"use client";

import React from "react";
import BlogHeader from "@/components/blog/BlogHeader";
import FeaturedBlog from "@/components/blog/FeaturedBlog";
import BlogSection from "@/components/blog/BlogSection";
import { useStaggerAnimation } from "@/hooks/useStaggerAnimation";

const BlogPage = () => {
  // Single call for the whole page: animates all data-sttr-wrapper / data-sttr-card (header, featured, blog section + cards)
  useStaggerAnimation({
    stagger: 0.2,
    duration: 0.8,
    waitForPreloader: false,
    start: "top 60%",
  });

  return (
    <div>
      <BlogHeader />
      <FeaturedBlog />
      <BlogSection />
    </div>
  );
};

export default BlogPage
