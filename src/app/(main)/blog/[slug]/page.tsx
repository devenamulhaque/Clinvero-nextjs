import { BLOG_DETAILS } from "@/data/blogDetails";
import { FEATURED_BLOGS, LATEST_NEWS } from "@/data/blogData";
import Image from "next/image";
import { notFound } from "next/navigation";
import BlogCard from "@/components/blog/BlogCard";

interface BlogDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const ALL_BLOGS = [...FEATURED_BLOGS, ...LATEST_NEWS];

export default async function BlogDetailPage({ params }: BlogDetailsPageProps) {
  const { slug } = await params;

  const blog = BLOG_DETAILS.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = ALL_BLOGS.filter(
    (item) => item.category === blog.category && item.slug !== slug
  ).slice(0, 3);

  return (
    <main>
      {/* Blog Hero Section */}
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

          {/* Featured Banner Image */}
          <div className="pt-10 md:pt-15" data-sttr-card>
            <Image
              src={blog.mainImage}
              alt={blog.title}
              width={1400}
              height={700}
              className="rounded-[25px] sm:rounded-[35px] lg:rounded-[54px] w-full object-cover aspect-10/5 md:aspect-13/6"
              priority
            />
          </div>

          {/* Dynamic Content Body (Rich Text) */}
          <div
            className="prose md:max-w-225 mx-auto pt-10 md:pt-15 lg:pt-20
              md:prose-img:rounded-4xl prose-p:text-paragraph
              prose-h1:text-4xl sm:prose-h1:text-5xl md:prose-h1:text-6xl lg:prose-h1:text-7xl
              prose-h2:text-3xl sm:prose-h2:text-4xl md:prose-h2:text-5xl lg:prose-h2:text-[56px]
              prose-h3:text-2xl sm:prose-h3:text-3xl md:prose-h3:text-4xl lg:prose-h3:text-5xl
              prose-h4:text-2xl sm:prose-h4:text-3xl md:prose-h4:text-4xl lg:prose-h4:text-[40px]
              prose-h5:text-2xl md:prose-h5:text-3xl lg:prose-h5:text-[32px]
              prose-h6:text-2xl
              prose-headings:font-bold prose-headings:text-title prose-headings:mt-0 prose-headings:mb-4
              prose-img:mb-0 prose-span:text-center
              prose-ul:list-disc prose-ol:list-decimal
              post-content prose-p:text-lg
              prose-li:text-paragraph prose-li:text-base md:prose-li:text-lg"
            data-sttr-card
            dangerouslySetInnerHTML={{ __html: blog.content || "" }}
          />
        </div>
      </section>

      {/* Related Blogs Section */}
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
