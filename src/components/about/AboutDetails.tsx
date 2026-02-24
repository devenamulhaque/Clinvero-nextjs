'use client'
import Image from "next/image";

export default function AboutDetails() {
  return (
    <section className="section-spacing">
      <div className="container">
        <div
          className="flex justify-center lg:justify-between flex-wrap lg:flex-nowrap gap-10"
          data-sttr-wrapper
        >
          <div className="lg:max-w-142" data-sttr-card>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2]">
              Our Mission
            </h3>
            <p
              className="text-base sm:text-lg md:text-xl font-normal leading-[1.5] pt-4 sm:pt-8"
              data-sttr-card
            >
              Our mission is to empower global healthcare providers and medical
              communities with clean, affordable, and highly efficient technology
              solutions. We are dedicated to creating a future where clinical
              excellence is scalable by reducing system complexities and
              maximizing the positive impact of data in patient treatment.
              Through innovation and integrity, we strive to inspire positive
              shifts in operational effectiveness and clinical outcomes
              worldwide.
            </p>
          </div>
          <div data-sttr-card>
            <Image
              src="/images/about/about-detail.png"
              alt="about-detail"
              width={572}
              height={400}
              className="lg:max-w-120 xl:max-w-143 mx-auto object-cover rounded-[30px]"
              data-lag="0.05"
            />
          </div>
        </div>

        <div
          className="flex justify-center lg:justify-between flex-wrap-reverse lg:flex-nowrap gap-10 pt-10 md:pt-15 lg:pt-20"
          data-sttr-wrapper
        >
          <div data-sttr-card>
            <Image
              src="/images/about/about-detail-2.png"
              alt="about-detail"
              width={572}
              height={400}
              className="lg:max-w-120 xl:max-w-143 mx-auto object-cover rounded-[30px]"
              data-lag="0.05"
            />
          </div>
          <div className="lg:max-w-142">
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2]"
              data-sttr-card
            >
              Our Vision
            </h3>
            <p
              className="text-base sm:text-lg md:text-xl font-normal leading-[1.5] pt-4 sm:pt-8"
              data-sttr-card
            >
              Our vision is a world where intelligent, integrated technology
              drives every aspect of patient care. We see Clinvero technology
              meeting global healthcare needs efficiently, replacing fragmented
              legacy systems with unified, secure, and resilient digital
              infrastructures. By making cutting-edge health technology the
              standard, we contribute to better resource allocation, enhanced
              clinical precision, and patient-centered health systems that
              support future generations of providers and communities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
