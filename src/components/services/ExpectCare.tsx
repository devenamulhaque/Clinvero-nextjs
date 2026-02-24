'use client';

import { useState } from 'react';
import Image from 'next/image';

import Assessment from '@/components/icons/Assessment';
import AfterCare from '@/components/icons/AfterCare';
import Intervention from '@/components/icons/Intervention';

const accordionData = [
  {
    id: 1,
    title: 'Expert Initial Assessment',
    description:
      'Meet with our board-certified specialists for a comprehensive evaluation. We listen to your concerns and perform detailed diagnostic checks to build a foundation for your health.',
    image: '/images/services-detail/accordion.png',
    icon: Assessment,
  },
  {
    id: 2,
    title: 'Dedicated Aftercare & Follow-up',
    description:
      "Your health journey doesn't end at the clinic door. We provide routine follow-up appointments and recovery monitoring to ensure your long-term wellness and peace of mind.",
    image: '/images/services-detail/accordion-2.jpg',
    icon: AfterCare,
  },
  {
    id: 3,
    title: 'Precision Medical Intervention',
    description:
      'Utilizing the latest medical technology and evidence-based practices, we design a treatment plan tailored specifically to your body’s unique needs and recovery goals.',
    image: '/images/services-detail/accordion-3.jpg',
    icon: Intervention,
  },
];

const ExpectCare = () => {
  const [active, setActive] = useState(1);

  const activeItem =
    accordionData.find((item) => item.id === active) || accordionData[0];

  return (
    <section className="section-spacing" data-sttr-wrapper>
      <div className="container">

        {/* Header */}
        <div className="text-center md:max-w-[850px] mx-auto" data-sttr-wrapper>
          <h2 className="font-bold leading-[1.2] text-3xl sm:text-4xl md:text-[40px] lg:text-5xl xl:text-[56px]" data-sttr-card>
            What to Expect from Our Care
          </h2>
          <p className="pt-4 text-base md:text-lg leading-[1.5] text-gray-600" data-sttr-card>
            Providing a seamless healthcare journey from your first visit to your full recovery.
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-8 xl:gap-10 items-center pt-16 sm:pt-20" data-sttr-wrapper>

          {/* Left Side */}
          <div className="order-2 lg:order-1 flex flex-col gap-8" data-sttr-card>
            {accordionData.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  className={`cursor-pointer p-6 md:p-8 rounded-tr-4xl rounded-br-4xl transition-all duration-300 ${
                    isActive
                      ? 'bg-[#E6F0ED] border-l-4 border-primary'
                      : 'bg-transparent'
                  }`}
                  data-sttr-card
                >
                  <div className="flex gap-3 items-center mb-3" >
                    <Icon />
                    <h5 className="font-semibold leading-[1.5]" >
                      {item.title}
                    </h5>
                  </div>

                  {/* Always visible text */}
                  <p className="text-base leading-[1.5] text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Image */}
          <div className="relative order-1 lg:order-2" data-sttr-card>
            <Image
              src={activeItem.image}
              alt={activeItem.title}
              width={650}
              height={750}
              className="md:rounded-[54px] object-cover mx-auto transition-all duration-500"
              priority
              data-sttr-card
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpectCare;