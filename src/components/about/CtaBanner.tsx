import Link from "next/link";
import CtaLogo from "@/components/icons/CtaLogo";

export default function CtaBanner() {
  return (
    <section className="relative py-15 md:py-23 bg-center bg-cover bg-no-repeat" style={{ backgroundImage: "url('/images/service/BG.png')" }} >
      <div className="container" data-sttr-wrapper>
        <div className="text-center sm:max-w-195 mx-auto">
          <div className="flex justify-center" data-sttr-card>
            <CtaLogo />
          </div>
          <h1 className="text-white font-bold pt-8" data-sttr-card>
            Consult With Our Expert Medical Specialists
          </h1>
          <p className="pt-4 text-white pb-8 text-base md:text-lg leading-[1.3]" data-sttr-card >
            Experience a higher standard of healthcare with our board-certified
            doctors and state-of-the-art facilities dedicated to your long-term
            wellness and recovery.
          </p>
          <div data-sttr-card>
            <Link href="/contact"
              className="inline-flex py-3 px-6 bg-white rounded-full text-title font-semibold hover:bg-black transition duration-500 hover:text-white"
            >
              Schedule Your Consultation
              
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
