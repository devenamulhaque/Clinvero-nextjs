import Image from 'next/image';
import Link from 'next/link';
import Facebook from '@/components/icons/Facebook';
import Twitter from '@/components/icons/Twitter';
import Instagram from '@/components/icons/Instagram';
import Linkedin from '@/components/icons/Linkedin';

interface AuthorCardProps {
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

const SOCIAL_LINKS = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
] as const;

const AuthorCard = ({ name, role, bio, avatar }: AuthorCardProps) => {
  return (
    <div
      className="max-w-143 xl:max-w-100 bg-text-primary p-5 xl:p-9 rounded-xl md:rounded-2xl lg:rounded-3xl text-center mx-auto"
      data-sttr-card
    >
      <div className="flex justify-center">
        <Image
          className="max-w-30 rounded-4xl"
          src={avatar}
          alt={name}
          width={120}
          height={120}
        />
      </div>
      <p className="pt-6 font-semibold text-title text-lg">{name}</p>
      <p className="text-title pt-0.5 text-sm">{role}</p>
      <p className="pt-6 text-base leading-[1.4]">{bio}</p>
      <div className="flex gap-8 justify-center pt-6">
        {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
          <Link
            key={label}
            href={href}
            aria-label={label}
            className="transition duration-400 hover:text-primary"
          >
            <Icon />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AuthorCard;
