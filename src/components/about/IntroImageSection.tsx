'use client'
import Image from "next/image";

export default function IntroImageSection() {
  return (
    <section className="ml-7 md:ml-14 mr-7 md:mr-14" data-sttr-wrapper>
      <div data-sttr-card>
        <Image
          src="/images/about/intro-section.png"
          alt="intro-section"
          width={1408}
          height={547}
          className="w-full h-full object-cover aspect-[18/7] rounded-2xl md:rounded-[30px] lg:rounded-[40px] 2xl:rounded-[54px]"
          data-lag="0.05"
        />
      </div>
    </section>
  );
}
