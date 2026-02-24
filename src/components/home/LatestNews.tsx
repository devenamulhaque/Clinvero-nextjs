import { LATEST_NEWS } from "@/data/blogData";
import BlogCard from "@/components/blog/BlogCard";

const LatestNews = () => {
  const latestThree = LATEST_NEWS.slice(0, 3);

  return (
    <section className="border-t border-card-border section-spacing" data-sttr-wrapper>
      <div className="container">
        <h2 className="font-bold" data-sttr-card>Latest News</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 pt-12.5 gap-7.5">
          {latestThree.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
