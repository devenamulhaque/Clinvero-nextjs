import Image from "next/image";

const PatientCenteredCare = () => {
  return (
    <section className="border-t border-card-border section-spacing" data-sttr-wrapper>
      <div className="container">
        <div className="grid xl:grid-cols-3 gap-8 xl:gap-10">
          <div className="flex flex-col justify-between gap-5">
            <div data-sttr-card>
              <p className="text-title leading-[1.4] text-xl">
                CLINICAL EXCELLENCE
              </p>
              <h2 className="text-4xl xl:text-5xl font-bold pt-3 leading-[1.2]">
                Patient-Centered Care You Can Trust
              </h2>
            </div>
            <div>
              <h4 className="font-bold leading-[1.4]">
                At Clinvero, our solutions are built to last with minimal
                clinical interruption.
              </h4>
              <p className="pt-4.5 leading-[1.4] text-base">
                At our medical center, we prioritize your health and comfort
                above all else. Our facility combines world-class medical
                expertise with a compassionate touch to ensure every patient
                receives a personalized treatment plan. We are dedicated to
                maintaining the highest standards.
              </p>
            </div>
          </div>

          <div className="xl:col-span-2 grid md:grid-cols-2 gap-12 lg:gap-8 xl:gap-10 items-center">
            <div data-sttr-card>
              <Image
                className="mx-auto aspect-4/6 rounded-3xl md:rounded-[35px] lg:rounded-[54px]"
                src="/images/home-page/home-page-002.png"
                alt="Patient Care"
                width={400}
                height={600}
              />
            </div>

            <div data-sttr-card>
              <div>
                <h4 className="font-bold">Expert Medical Staff</h4>
                <p className="text-base">
                  Our team consists of board-certified specialists and
                  experienced nursing staff dedicated to providing top-tier
                  medical intervention and support.
                </p>
              </div>
              <div className="pt-12">
                <h4 className="font-bold">Modern Facilities</h4>
                <p className="text-base">
                  We utilize the latest medical technology and sterile
                  environments to ensure that every procedure is performed with
                  maximum safety and precision.
                </p>
              </div>
              <div className="pt-12">
                <h4 className="font-bold">Personalized Care Plans</h4>
                <p className="text-base">
                  Every patient is unique. We provide tailored recovery
                  strategies and routine follow-ups to ensure long-term health
                  and wellness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PatientCenteredCare;
