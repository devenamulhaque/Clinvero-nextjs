import { Blog } from '@/data/blogData';
import RecentPostCard from './RecentPostCard';
import AuthorCard from './AuthorCard';
import PopularTagsCard from './PopularTagsCard';

interface BlogSidebarProps {
  recentPosts: Blog[];
  author: {
    name: string;
    role: string;
    bio: string;
    avatar: string;
  };
}

const BlogSidebar = ({ recentPosts, author }: BlogSidebarProps) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-col gap-8 sticky top-0 xl:self-start">
      <RecentPostCard posts={recentPosts} />
      <AuthorCard {...author} />
      <PopularTagsCard />
    </div>
  );
};

export default BlogSidebar;
