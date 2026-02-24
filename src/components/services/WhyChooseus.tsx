import { ReactNode } from "react";
import PlusIcon from "@/components/icons/PlusIcon";
import InnovationIcon from "@/components/icons/InnovationIcon";
import HolisticIcon from "@/components/icons/HolisticIcon";
import { useStaggerAnimation } from "@/hooks/useStaggerAnimation";

type ReasonItem = {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
};

const reasons: ReasonItem[] = [
  {
    id: "clinical-excellence",
    title: "Our Clinical Excellence",
    description:
      "Choosing the right healthcare provider is a vital decision for your family's future. Our facility is dedicated to maintaining the highest clinical standards",
    icon: <PlusIcon />,
  },
  {
    id: "innovation",
    title: "Redefined Through Innovation",
    description:
      "We believe that modern medicine should be accessible, efficient, and deeply personal. By integrating cutting-edge clinical technology with a human",
    icon: <InnovationIcon />,
  },
  {
    id: "holistic",
    title: "A Holistic Approach",
    description:
      "Our clinic offers more than just medical treatments; we provide a comprehensive partnership for your lifelong health journey. From routine pediatric check-ups",
    icon: <HolisticIcon />,
  },
];

function ReasonCard({ item }: { item: ReasonItem }) {
  return (
    <div className="bg-text-primary p-6 md:p-8 rounded-4xl" data-sttr-card>
      <div className="bg-title w-12 h-12 md:w-15 md:h-15 flex items-center justify-center rounded-2xl">
        {item.icon}
      </div>
      <h4 className="pt-4 md:pt-7 font-bold leading-[1.5]">{item.title}</h4>
      <div className="border-b border-container-border pt-4" />
      <p className="pt-4 font-normal leading-[1.5]">{item.description}</p>
    </div>
  );
}

export default function WhyChooseus() {
  useStaggerAnimation();
  return (
    <section className="pt-7.5 md:pt-10 lg:pt-15 2xl:pt-28 pb-7.5 md:pb-10 lg:pb-15 2xl:pb-28" data-sttr-wrapper >
      <div className="container">
        <div className="flex justify-center" data-sttr-card>
          <h2 className="font-bold font-urbanist">Why Choose Us</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-12 gap-7">
          {reasons.map((item) => (
            <ReasonCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
