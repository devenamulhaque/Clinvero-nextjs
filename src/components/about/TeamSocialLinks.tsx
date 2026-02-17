import Facebook from "@/components/icons/Facebook";
import Twitter from "@/components/icons/Twitter";
import Instagram from "@/components/icons/Instagram";
import Linkedin from "@/components/icons/Linkedin";

export default function TeamSocialLinks() {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 opacity-0 translate-y-8 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0">
      <a href="#" className="transition duration-400 hover:text-primary" aria-label="Facebook">
        <Facebook/>
      </a>
      <a href="#" className="transition duration-400 hover:text-primary" aria-label="Twitter">
        <Twitter />
      </a>
      <a href="#" className="transition duration-400 hover:text-primary" aria-label="Instagram">
        <Instagram />
      </a>
      <a href="#" className="transition duration-400 hover:text-primary" aria-label="LinkedIn">
        <Linkedin />
      </a>
    </div>
  );
}
