import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FEATURED_BLOGS, Blog } from '@/data/blogData'

// ─── Sub-component: BlogCard
const FeaturedBlogCard = ({ blog }: { blog: Blog }) => {
  return (
    <div className="group" data-sttr-card>
      <Link href={`/blog/${blog.slug}`} className="block overflow-hidden rounded-2xl sm:rounded-[40px]">
        <Image
          className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={blog.image}
          alt={blog.title}
          width={800}
          height={450}
        />
      </Link>
      
      <div className="flex justify-between pt-7 flex-wrap gap-5">
        <Link
          href={`/blog?category=${blog.category.toLowerCase()}`}
          className="bg-text-primary py-1.5 px-4 rounded-2xl inline-flex items-center text-sm md:text-base text-title hover:bg-primary hover:text-white transition duration-300"
        >
          {blog.category}
        </Link>
        
        <div className="flex gap-2.5 items-center">
          <Image
            className="rounded-full w-7 h-7 object-cover"
            src={blog.authorAvatar}
            alt={blog.author}
            width={28}
            height={28}
          />
          <div className="flex items-center gap-3">
            <span className="text-sm md:text-base text-title font-medium">{blog.author}</span>
            <time dateTime={blog.isoDate} className="border-l border-black/20 pl-3 text-xs md:text-sm text-paragraph">
              {blog.date}
            </time>
          </div>
        </div>
      </div>

      <Link href={`/blog/${blog.slug}`}>
        <h3 className="font-bold pt-4 leading-[1.4] hover:text-primary transition duration-400">
          {blog.title}
        </h3>
      </Link>
      
      <p className="pt-3 text-base leading-[1.6] text-paragraph line-clamp-3">
        {blog.excerpt}
      </p>
    </div>
  )
}

// ─── Main Component
const FeaturedBlog = () => {
  return (
    <section
      className="section-spacing py-12 md:py-20"
      data-sttr-wrapper
    >
      <div className="container">
        <h2
          className="font-bold text-[28px] sm:text-3xl md:text-4xl lg:text-5xl"
          data-sttr-card
        >
          Featured Blogs
        </h2>

        <div className="grid md:grid-cols-2 pt-10 md:pt-12.5 gap-10">
          {FEATURED_BLOGS.map((blog) => (
            <FeaturedBlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedBlog