import Link from 'next/link';
import { Blog } from '@/data/blogData';

interface RecentPostCardProps {
  posts: Blog[];
}

const RecentPostCard = ({ posts }: RecentPostCardProps) => {
  return (
    <div
      className="xl:max-w-100 mx-auto bg-text-primary p-8 xl:p-9 rounded-xl md:rounded-2xl lg:rounded-3xl"
      data-sttr-card
    >
      <h4 className="font-bold">Recent Post</h4>
      {posts.map((post, index) => (
        <div key={post.id}>
          <p className="text-base text-title pt-3.5">
            <Link
              href={`/blog/${post.slug}`}
              className="hover:text-primary transition duration-300"
            >
              {post.title}
            </Link>
          </p>
          {index < posts.length - 1 && (
            <div className="border-b border-card-border pt-3.5" />
          )}
        </div>
      ))}
    </div>
  );
};

export default RecentPostCard;
