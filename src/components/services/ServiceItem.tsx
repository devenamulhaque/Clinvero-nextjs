import Image from "next/image";
import Link from "next/link";
import { useStaggerAnimation } from "@/hooks/useStaggerAnimation";

export type ServiceItemData = {
  id: string;
  number: string;
  title: string;
  titleMaxWidth?: "max-w-55" | "max-w-45";
  tags: string[];
  description: string;
  image: string;
};

const services: ServiceItemData[] = [
  {
    id: "general-consultation",
    number: "01",
    title: "General Consultation",
    titleMaxWidth: "max-w-55",
    tags: ["Wellness", "Prevention", "Checkups"],
    description:
      "Our general practitioners provide a comprehensive range of healthcare services, including detailed wellness exams, routine vaccinations, and effective treatment for common illnesses. We focus on building long-term relationships with our patients.",
    image: "/images/service/Minimalist .png",
  },
  {
    id: "specialized-cardiology",
    number: "02",
    title: "Specialized Cardiology",
    titleMaxWidth: "max-w-55",
    tags: ["Precision", "Monitoring", "Cardiac"],
    description:
      "Utilizing the most sophisticated state-of-the-art diagnostic tools available, our heart specialists offer complete cardiovascular evaluations and high-precision stress testing. We are dedicated to creating personalized heart disease management plans.",
    image: "/images/service/Geometric.png",
  },
  {
    id: "pediatric-care",
    number: "03",
    title: "Pediatric Care",
    titleMaxWidth: "max-w-45",
    tags: ["Growth", "Vaccination", "Compassion"],
    description:
      "From the very first newborn screenings to regular adolescent check-ups, our board-certified pediatricians provide a friendly, supportive environment for children of all ages. We offer highly specialized care tailored to your child's unique physical and emotional.",
    image: "/images/service/Geometric (2).png",
  },
  {
    id: "diagnostic-imaging",
    number: "04",
    title: "Diagnostic Imaging",
    titleMaxWidth: "max-w-55",
    tags: ["Clarity", "Scanning", "Technology"],
    description:
      "Our advanced imaging center is fully equipped with the latest MRI, CT scan, and X-ray technology to provide high-definition insights into your internal health. By delivering fast and highly accurate results, we empower our medical team to make informed.",
    image: "/images/service/Geometric (3).png",
  },
];

function ServiceCard({
  item,
  isLast,
  isFirst,
}: {
  item: ServiceItemData;
  isLast: boolean;
  isFirst: boolean;
}) {
  return (
    <div data-sttr-wrapper>
      <div data-sttr-card>
        <Link href={`/services-detail`}>
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:flex justify-between gap-5 ${ !isFirst ? "pt-15" : "" }`} >
            <div className="flex flex-col gap-2 md:gap-4 lg:gap-7 md:col-span-2">
              <span className="text-sm font-normal">{item.number}</span>
              <h3 className={`font-bold leading-[1.4] text-[24px] lg:text-2xl xl:text-[32px] ${ item.titleMaxWidth ? `lg:${item.titleMaxWidth}` : "lg:max-w-55" }`} >
                {item.title}
              </h3>
            </div>
            <div className="md:max-w-95">
              <ul className="flex gap-x-6 gap-y-1 sm:gap-y-1 flex-wrap list-inside">
                {item.tags.map((tag, idx) => (
                  <li key={tag}
                    className={`text-title font-semibold text-[15px] md:text-lg ${ idx > 0 ? "list-disc" : "" }`} >
                    {tag}
                  </li>
                ))}
              </ul>
              <p className="pt-7.5 text-title leading-[1.4]">{item.description}</p>
            </div>
            <div>
              <Image
                src={item.image}
                alt={item.title}
                width={432}
                height={288}
                className="w-full rounded-4xl object-cover md:max-w-108"
              />
            </div>
          </div>
        </Link>
        {!isLast && (
          <div className="border-b border-container-border pt-10 md:pt-15" />
        )}
      </div>
    </div>
  );
}

export default function ServiceItem() {
  useStaggerAnimation();
  return (
    <section className="border-b border-container-border pt-7.5 md:pt-10 lg:pt-15 2xl:pt-28 pb-7.5 md:pb-10 lg:pb-15 2xl:pb-28">
      <div className="container">
        <div>
          {services.map((item, index) => (
            <ServiceCard
              key={item.id}
              item={item}
              isLast={index === services.length - 1}
              isFirst={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
