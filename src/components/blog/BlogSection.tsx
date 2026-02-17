import React from 'react';
import { LATEST_NEWS } from '@/data/blogData';
import BlogCard from '@/components/blog/BlogCard';
import ChevronLeft from '@/components/icons/ChevronLeft';
import ChevronRight from '@/components/icons/ChevronRight';
import DotsIcon from '@/components/icons/DotsIcon';

const LatestNews = () => {
  return (
    <section className="pt-10 lg:pt-20 pb-20 lg:pb-28 border-t border-card-border" data-sttr-wrapper>
      <div className="container">
        <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl" data-sttr-card>
          Latest News
        </h2>
        
        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 pt-10 md:pt-12.5 gap-7.5">
          {LATEST_NEWS.map((item) => (
            <BlogCard key={item.id} blog={item} />
          ))}
        </div>

        {/* Pagination Section */}
        <div className="pt-10 md:pt-20" data-sttr-card>
          <ul className="flex gap-3 justify-center items-center">
            <PaginationItem icon={<ChevronLeft />} />
            <PaginationItem text="01" active />
            <PaginationItem text="02" />
            <PaginationItem icon={<DotsIcon />} isDots />
            <PaginationItem text="11" />
            <PaginationItem icon={<ChevronRight />} />
          </ul>
        </div>
      </div>
    </section>
  );
};

// Simple helper component for Pagination Cleanliness
const PaginationItem = ({
  text,
  icon,
  active,
  isDots,
}: {
  text?: string;
  icon?: React.ReactNode;
  active?: boolean;
  isDots?: boolean;
}) => (
  <li className={`
    w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-[10px] md:rounded-2xl cursor-pointer transition duration-300
    ${active ? 'bg-primary text-white font-semibold' : 'bg-text-primary text-title hover:bg-primary hover:text-white'}
    ${isDots ? 'cursor-default flex-col justify-end pb-4' : 'font-semibold text-xl'}
  `}>
    {text || icon}
  </li>
);

export default LatestNews;