'use client'
import IntegrityComplianceIcon from "@/components/icons/IntegrityComplianceIcon";
import InnovationScalabilityIcon from "@/components/icons/InnovationScalabilityIcon";
import ImpactExcellenceIcon from "@/components/icons/ImpactExcellenceIcon";

const values = [
  {
    title: "Integrity & Compliance",
    description:
      "We uphold the highest ethical standards in data management and regulatory compliance (HIPAA/GDPR), ensuring absolute confidentiality and trust in every clinical and business interaction.",
    icon: <IntegrityComplianceIcon />,
  },
  {
    title: "Innovation & Scalability",
    description:
      "Easily adaptable to any clinical setting, our solutions integrate smoothly into existing health infrastructures, continuously evolving to deliver next-generation efficiency and support.",
    icon: <InnovationScalabilityIcon />,
  },
  {
    title: "Impact & Excellence",
    description:
      "We provide robust clinical support and routine system checks to ensure our platform is running at peak efficiency, striving always to deliver tangible, positive for both patients and providers.",
    icon: <ImpactExcellenceIcon />,
  },
];

export default function CoreValuesSection() {
  return (
    <section
      className="section-spacing border-t border-card-border"
      data-sttr-wrapper
    >
      <div className="container">
        <div className="flex justify-between gap-4 flex-wrap md:flex-nowrap">
          <div>
            <p className="text-title font-normal text-xl leading-[1.4] max-w-45" data-sttr-card >
              OUR CORE VALUES
            </p>
          </div>
          <div data-sttr-card>
            <h3 className="about-text-split md:max-w-218 leading-[1.2] text-2xl sm:text-3xl lg:text-[40px] font-bold">
              Together, we can elevate the standard of global healthcare. Join
              us on our journey towards intelligent, secure, and highly
              efficient health systems built on trust, clinical integrity, and
              technological advancement.
            </h3>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 pt-10 md:pt-15 lg:pt-20">
          {values.map((item, index) => (
            <div key={index} data-sttr-card>
              <div className="icon">{item.icon}</div>
              <h3 className="text-2xl md:text-3xl lg:text-[32px] font-bold leading-[1.3] pt-4 lg:pt-10">
                {item.title}
              </h3>
              <p className="pt-3 text-base font-normal leading-[1.4]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
