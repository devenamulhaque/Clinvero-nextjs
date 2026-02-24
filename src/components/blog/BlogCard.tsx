"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Blog } from "@/data/blogData";

interface BlogCardProps {
  blog: Blog;
}

const BlogCard = ({ blog }: BlogCardProps) => {
  return (
    <div data-sttr-card className="group flex flex-col h-full">
      {/* Dynamic Link for Image */}
      <Link href={`/blog/${blog.slug}`} className="block overflow-hidden rounded-2xl">
        <Image 
          src={blog.image} 
          alt={blog.title}
          width={800}
          height={450}
          // Fixed height to 275px as requested, object-cover prevents stretching
          className="w-full h-[275px] object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </Link>
      
      <div className="flex justify-between pt-7 flex-wrap gap-5 items-center">
        {/* Category Link */}
        <Link 
          href={`/blog/${blog.slug}`} 
          className="bg-text-primary py-1.5 px-4 rounded-2xl text-sm md:text-base text-title hover:bg-primary hover:text-white transition duration-300"
        >
          {blog.category}
        </Link>
        
        <div className="flex gap-2.5 items-center">
          <Image 
            src={blog.authorAvatar} 
            alt={blog.author}
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover" 
          />
          <span className="text-sm md:text-base text-title font-medium">
            {blog.author}
          </span>
        </div>
      </div>

      {/* Dynamic Title Link */}
      <Link href={`/blog/${blog.slug}`}>
        <h4 className="font-bold pt-4 leading-[1.4] hover:text-primary transition duration-400">
          {blog.title}
        </h4>
      </Link>
      
      <p className="pt-3 text-base leading-[1.4] text-paragraph line-clamp-2">
        {blog.excerpt}
      </p>
    </div>
  );
};

export default BlogCard;