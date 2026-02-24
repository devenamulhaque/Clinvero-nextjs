'use client'
import CtaLogo from "@/components/icons/CtaLogo";
import Button from "@/components/shortCode/ui/Button";

export default function CtaBanner() {
  return (
    <section className="relative py-15 md:py-23 bg-center bg-cover bg-no-repeat" style={{ backgroundImage: "url('/images/service/BG.png')" }} data-sttr-wrapper>
      <div className="container">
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
            <Button href="/contact" variant="secondary">
              Schedule Your Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
