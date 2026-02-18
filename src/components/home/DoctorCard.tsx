import Image from "next/image";
import Facebook from "@/components/icons/Facebook";
import Twitter from "@/components/icons/Twitter";
import Instagram from "@/components/icons/Instagram";
import Linkedin from "@/components/icons/Linkedin";
import type { Doctor } from "@/data/doctorsData";

const DoctorCard = ({ doctor }: { doctor: Doctor }) => {
  return (
    <div className="relative group overflow-hidden rounded-3xl bg-text-primary mx-auto sm:max-w-73 h-100 hover:bg-primary duration-500 flex flex-col justify-between">
      <Image
        src={doctor.image}
        alt={doctor.name}
        width={292}
        height={400}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 object-contain transition-transform duration-500 group-hover:scale-105 z-0 max-h-[calc(100%-80px)]"
      />

      <div className="relative z-10 px-6 py-4">
        <h5 className="font-bold leading-[1.4] group-hover:text-white text-left">
          {doctor.name}
        </h5>
        <p className="text-sm leading-normal group-hover:text-white/80 sm:text-left">
          {doctor.role}
        </p>

        <div className="absolute top-22 left-6 flex gap-4 z-10 opacity-0 transition-opacity duration-400 group-hover:opacity-100 items-center group-hover:text-white">
          {doctor.socials.facebook && (
            <a href={doctor.socials.facebook} className="transition duration-400 hover:text-title">
              <Facebook />
            </a>
          )}
          {doctor.socials.twitter && (
            <a href={doctor.socials.twitter} className="transition duration-400 hover:text-title">
              <Twitter />
            </a>
          )}
          {doctor.socials.instagram && (
            <a href={doctor.socials.instagram} className="transition duration-400 hover:text-title">
              <Instagram />
            </a>
          )}
          {doctor.socials.linkedin && (
            <a href={doctor.socials.linkedin} className="transition duration-400 hover:text-title">
              <Linkedin />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
