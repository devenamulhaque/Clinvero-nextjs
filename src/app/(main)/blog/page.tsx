import React from 'react'

import BlogHeader from '@/components/blog/BlogHeader'
import FeaturedBlog from '@/components/blog/FeaturedBlog'
import BlogSection from '@/components/blog/BlogSection'

const BlogPage = () => {
  return (
    <div>
      <BlogHeader />
      <FeaturedBlog />
      <BlogSection />
    </div>
  )
}

export default BlogPage
