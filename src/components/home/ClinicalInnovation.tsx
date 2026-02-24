import Image from "next/image";
import Link from "next/link";
import ArrowRight from "@/components/icons/ArrowRight";

const ClinicalInnovation = () => {
  return (
    <section className="border-t border-card-border section-spacing" data-sttr-wrapper>
      <div className="container">
        <div className="lg:flex gap-12 justify-between items-center">
          <div data-sttr-card>
            <Image
              className="aspect-[5.5/4.5] object-cover rounded-[30px] md:rounded-[54px]"
              src="/images/home-page/home-page-001.png"
              alt="Clinical Innovation"
              width={570}
              height={470}
            />
          </div>

          <div className="pt-10 lg:pt-0 lg:max-w-142.5" data-sttr-card>
            <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.2]">
              Leading the Way in Clinical Innovation
            </h2>
            <p className="pt-5 font-normal text-lg leading-[1.5]">
              At Clinvero, we are pioneers in providing cutting-edge health
              technology solutions that empower providers and institutions to
              embrace efficient, data-driven medicine. Our mission is to
              revolutionize the clinical landscape with advanced technology,
              driving a future where health systems are optimized for precision
              and care.
            </p>
            <div>
              <Link
                href="/about"
                className="flex items-center pt-10 gap-1.5 font-semibold text-base text-title"
              >
                Explore Our R&D Initiatives
                <ArrowRight className="text-title" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicalInnovation;
