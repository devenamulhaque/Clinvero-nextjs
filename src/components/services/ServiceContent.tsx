'use client';

import Image from 'next/image';
import Link from 'next/link';

const ServiceContent = () => {
  return (
    <section className="section-spacing" data-sttr-wrapper>
      <div className="container">
        {/* Hero Content */}
        <div className="text-center md:max-w-[680px] mx-auto">
          <h1
            className="font-bold leading-[1.2] text-3xl sm:text-4xl md:text-[40px] lg:text-5xl xl:text-[56px]"
            data-sttr-card
          >
            Diagnostic Imaging
          </h1>

          <p
            className="py-4 md:py-5 text-base md:text-lg leading-[1.5]"
            data-sttr-card
          >
            Our platform integration services enable smooth, secure, and compliant compatibility between disparate health records and clinical systems.
          </p>

          <div data-sttr-card>
            <Link
              href="/contact"
              className="text-white bg-primary px-4 sm:px-6 py-3 inline-flex leading-[1.5] font-semibold rounded-full hover:bg-black transition duration-300"
            >
              Request a Technical Brief
            </Link>
          </div>
        </div>

        {/* Content Section */}
        <div className="prose md:max-w-[900px] mx-auto pt-15 lg:pt-20 prose-img:rounded-4xl prose-h4:font-bold prose-h4:text-title prose-p:text-lg prose-p:text-paragraph">
          
          <div data-sttr-card>
            <Image
              src="/images/services-detail/Minimalist.png"
              alt="Diagnostic Imaging"
              width={1200}
              height={600}
              className="rounded-4xl"
              priority
            />
          </div>

          <h4>Unifying the Clinical Data Ecosystem</h4>
          <p>
            At Clinvero, we recognize that fragmented data severely limits clinical effectiveness and operational agility within healthcare organizations. Our Interoperability Solutions are designed to make data sharing and retrieval seamless across your entire network. By leveraging industry standards like HL7, FHIR, and advanced APIs, we eliminate data silos, ensuring that providers always have access to a single, comprehensive view of the patient record when and where they need it most.
          </p>

          <h4>Enabling Real-Time Patient Insights</h4>
          <p>
            We believe every clinical decision deserves to be informed by complete, accurate data. Our dedicated integration approach ensures that all historical records, real-time lab results, and patient-generated data flow securely and efficiently across all connected systems. By transitioning to fully interoperable digital health records, you save time, reduce costly administrative errors, and improve patient care quality.
          </p>

        </div>
      </div>
    </section>
  );
};

export default ServiceContent;