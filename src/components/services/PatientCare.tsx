'use client';

import Image from 'next/image';
import CheckIcon from '@/components/icons/CheckIcon';

const benefits = [
  'Personalized Treatment Plans',
  'Advanced Surgical Care',
  'Expert Medical Team',
  'Faster Recovery Times',
  'Emergency Support 24/7',
];

const PatientCare = () => {
  return (
    <section className="relative py-15 md:py-20 lg:py-25 bg-center bg-cover bg-no-repeat">
      
      {/* Background Image (Optimized) */}
      <Image
        src="/images/services-detail/service-benefits.png"
        alt="Patient Care Background"
        fill
        priority
        className="object-cover -z-10"
      />

      <div className="relative px-5 lg:px-0 md:pl-10 lg:pl-20 flex justify-center lg:justify-start">
        
        <div className="bg-white p-7 md:p-10 lg:p-16 max-w-[600px] rounded-4xl md:rounded-[54px] shadow-lg">
          
          <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.2]">
            Benefits of Our Patient Care
          </h2>

          <p className="text-lg pt-3 sm:pt-5 leading-[1.6] text-gray-600">
            At our clinic, we believe medical expertise should be the foundation
            for a healthier life. Our facility is designed to provide
            comprehensive care and specialized treatments, delivering measurable
            improvements in recovery, comfort, and wellness.
          </p>

          {/* Benefits List */}
          <div className="flex flex-col gap-4 md:gap-5 pt-8 md:pt-10">
            {benefits.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 sm:gap-5"
              >
                <CheckIcon />
                <h4 className="font-bold leading-[1.4]">
                  {item}
                </h4>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default PatientCare;