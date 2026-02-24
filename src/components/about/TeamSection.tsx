'use client'
import Image from "next/image";
import Link from "next/link";
import TeamSocialLinks from "./TeamSocialLinks";

const teamMembers = [
  { name: "Dr. Andrew Johnson", role: "Chief Medical Officer", image: "/images/about/team-01.png" },
  { name: "Alex Hussele", role: "Chief Technology Officer", image: "/images/about/team-02.png" },
  { name: "Dr. Jessica Mercedes", role: "Director of Clinical Integration", image: "/images/about/team-03.png" },
  { name: "Pete Parisian", role: "Chief Data Security Officer", image: "/images/about/team-04.png" },
  { name: "Dr. Joseph Cummings", role: "Lead Health Policy Analyst", image: "/images/about/team-05.png" },
  { name: "Daisy Bahringer", role: "Senior Solutions Architect", image: "/images/about/team-06.png" },
  { name: "Lamar Kilback", role: "Head of Client Success", image: "/images/about/team-07.png" },
  { name: "Megan Runolfsdottir", role: "VP of Market Strategy", image: "/images/about/team-08.png" },
];

export default function TeamSection() {
  return (
    <section
      className="pt-7.5 md:pt-10 lg:pt-15 xl:pt-20 2xl:pt-28 pb-16 lg:pb-20 xl:pb-25 2xl:pb-28 border-t border-card-border"
      data-sttr-wrapper
    >
      <div className="container">
        <div className="grid sm:grid-cols-2 gap-10 sm:gap-5">
          <h2
            className="leading-[1.1] font-bold text-3xl sm:text-4xl lg:text-5xl lg:text-[56px]"
            data-sttr-card
          >
            Meet the team
          </h2>
          <div data-sttr-card>
            <p className="text-base font-normal leading-[1.4]">
              We believe exceptional health technology requires tailored
              expertise from every discipline. Our approach is driven by a
              diverse, dedicated team of clinical leaders, certified engineers,
              and compliance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7.5 pt-10 md:pt-15 lg:pt-20">
          {teamMembers.map((member, index) => (
            <div key={index} data-sttr-card>
              <div className="relative group overflow-hidden rounded-3xl">
                <div>
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={298}
                    height={340}
                    className="w-full h-full sm:h-85 lg:max-w-74.5 object-center object-cover rounded-4xl"
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.1)_50%,rgba(255,255,255,1)_76.98%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <TeamSocialLinks />
              </div>
              <Link href="#">
                <h4 className="font-bold leading-[1.4] pt-5 hover:text-primary transition duration-400">
                  {member.name}
                </h4>
              </Link>
              <p className="pt-1 text-lg leading-[1.5]">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
