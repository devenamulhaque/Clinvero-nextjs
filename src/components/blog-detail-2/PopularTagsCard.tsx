import Link from 'next/link';

const TAGS = [
  'Diagnostics',
  'Hospital',
  'Triage',
  'Treatment',
  'Infection',
] as const;

const PopularTagsCard = () => {
  return (
    <div
      className="xl:max-w-100 bg-text-primary p-5 rounded-xl md:rounded-2xl lg:rounded-3xl"
      data-sttr-card
    >
      <h4 className="font-bold text-lg">Popular Tags</h4>
      <div className="pt-6 grid grid-cols-2 xl:grid-cols-3 gap-3">
        {TAGS.map((tag) => (
          <Link
            key={tag}
            href={`/blog?tag=${tag.toLowerCase()}`}
            className="bg-white hover:bg-primary hover:text-white duration-400 text-paragraph px-5 py-3 rounded-2xl text-sm text-center transition"
          >
            {tag}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularTagsCard;
