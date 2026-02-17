"use client";
import PageBanner from '@/components/shortCode/PageBanner';
import CtaBanner from '@/components/about/CtaBanner';
import React from 'react'
import ServiceItem from '@/components/services/ServiceItem';
import WhyChooseus from '@/components/services/WhyChooseus';
import ServiceTestimonials from '@/components/services/ServiceTestimonials';

const service = () => {
  return (
    <div>
      
      <PageBanner   
        title="Our Services"
        description="Discover Clinvero's suite of integrated health technology solutions. We meet clinical excellence with intelligent systems, and innovative."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service" },
        ]}
        backgroundImage="/images/service/service-banner.png"
      />


    <ServiceItem />
    <WhyChooseus />
    <ServiceTestimonials />

    <CtaBanner />

    </div>
  );
};

export default service;
