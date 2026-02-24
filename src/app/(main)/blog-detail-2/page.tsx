"use client";
import Image from 'next/image';
import { BLOG_DETAILS } from '@/data/blogDetails';
import { FEATURED_BLOGS, LATEST_NEWS } from '@/data/blogData';
import BlogCard from '@/components/blog/BlogCard';
import BlogSidebar from '@/components/blog-detail-2/BlogSidebar';
import { useStaggerAnimation } from '@/hooks/useStaggerAnimation';

const ALL_BLOGS = [...FEATURED_BLOGS, ...LATEST_NEWS];

const blog = BLOG_DETAILS[0];

const recentPosts = ALL_BLOGS.filter((b) => b.slug !== blog.slug).slice(0, 4);

const relatedBlogs = ALL_BLOGS.filter(
  (item) => item.category === blog.category && item.slug !== blog.slug
).slice(0, 3);

const author = {
  name: 'Dr. Anya Sharma',
  role: 'Lead Health Policy Analyst',
  bio: "I'm a leading expert in digital health regulation and platform governance. I specializes in analyzing the intersection of international privacy laws and clinical development.",
  avatar: '/images/blog-details-1/blog-detail-013.png',
};

export default function BlogDetail2Page() {
  // Single call for the whole page: animates all data-sttr-wrapper / data-sttr-card (hero, content, related blogs)
  useStaggerAnimation({
    stagger: 0.2,
    duration: 0.8,
    waitForPreloader: false,
    start: 'top 65%',
  });
  return (
    <main>
      {/* Hero Section */}
      <section className="section-spacing" data-sttr-wrapper>
        <div className="container">
          <div className="text-center md:max-w-170 mx-auto">
            <p
              className="text-primary font-bold leading-[1.4] text-base"
              data-sttr-card
            >
              {blog.category}
            </p>
            <h1
              className="font-bold leading-[1.2] pt-5 text-3xl sm:text-4xl md:text-[40px] lg:text-5xl xl:text-[56px]"
              data-sttr-card
            >
              {blog.title}
            </h1>
            <ul
              className="sm:flex items-center gap-4 justify-center text-center pt-5"
              data-sttr-card
            >
              <li>{blog.author}</li>
              <li>
                <svg
                  className="hidden sm:flex"
                  width="6"
                  height="6"
                  viewBox="0 0 6 6"
                  fill="none"
                >
                  <circle cx="3" cy="3" r="3" fill="#1B9C85" />
                </svg>
              </li>
              <li>Updated on: {blog.date}</li>
            </ul>
          </div>

          {/* Banner Image */}
          <div
            className="pt-10 md:pt-15 rounded-xl md:rounded-2xl lg:rounded-3xl"
            data-sttr-card
          >
            <Image
              src={blog.mainImage}
              alt={blog.title}
              width={1400}
              height={700}
              className="rounded-[24px] sm:rounded-[35px] lg:rounded-[54px] w-full object-cover aspect-10/5 md:aspect-13/6"
              priority
            />
          </div>

          {/* Content + Sidebar Layout */}
          <div className="flex flex-wrap gap-10 xl:gap-5 pt-10 md:pt-15 lg:pt-20 justify-center xl:justify-between">
            {/* Prose Content */}
            <div
              className="prose md:max-w-180
                md:prose-img:rounded-3xl prose-p:text-paragraph
                prose-h1:text-3xl md:prose-h1:text-4xl lg:prose-h1:text-5xl xl:prose-h1:text-7xl
                prose-h2:text-2xl md:prose-h2:text-3xl lg:prose-h2:text-4xl xl:prose-h2:text-[56px]
                prose-h3:text-xl md:prose-h3:text-2xl lg:prose-h3:text-3xl xl:prose-h3:text-5xl
                prose-h4:text-lg md:prose-h4:text-xl lg:prose-h4:text-2xl xl:prose-h4:text-[40px]
                prose-h5:text-[18px] md:prose-h5:text-lg lg:prose-h5:text-xl xl:prose-h5:text-[32px]
                prose-h6:text-[17px] lg:prose-h6:text-lg xl:prose-h6:text-2xl
                prose-headings:font-bold prose-headings:text-title prose-headings:mt-0 prose-headings:mb-4
                prose-img:mb-0 prose-span:text-center
                prose-ul:list-disc prose-ol:list-decimal
                prose-p:text-base md:prose-p:text-lg
                post-content prose-li:text-paragraph prose-li:text-base md:prose-li:text-lg"
              data-sttr-card
              dangerouslySetInnerHTML={{ __html: blog.content || '' }}
            />

            {/* Sidebar */}
            <BlogSidebar recentPosts={recentPosts} author={author} />
          </div>
        </div>
      </section>

      {/* Related Blogs */}
      <section
        className="border-t border-card-border section-spacing"
        data-sttr-wrapper
      >
        <div className="container">
          <h2 className="font-bold" data-sttr-card>
            Related Blogs
          </h2>

          {relatedBlogs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 pt-12.5 gap-7.5">
              {relatedBlogs.map((item) => (
                <BlogCard key={item.id} blog={item} />
              ))}
            </div>
          ) : (
            <p className="text-center text-paragraph pt-12.5">
              No related blogs found.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
