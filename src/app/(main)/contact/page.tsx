"use client";

import BodyClass from '@/components/Layouts/BodyClass';
import ServiceAccordion from '@/components/services/ServiceAccordion';
import PageBanner from '@/components/shortCode/PageBanner';
import React from 'react';
import ContactSection from '@/components/contact/ContactSection';
import { useStaggerAnimation } from '@/hooks/useStaggerAnimation';

const ContactPage = () => {
  // Single call for the whole page: animates all data-sttr-wrapper / data-sttr-card (hero, contact section, accordion)
  useStaggerAnimation({
    stagger: 0.2,
    duration: 0.8,
    waitForPreloader: false,
    start: 'top 65%',
  });

  return (
    <>
      <PageBanner
        title="Contact Us"
        description="Whether you are a potential partner, a health professional, or an existing user, Clinvero is here to support your journey."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        backgroundImage="/images/contact/contact-hero.png"
      />


    <ContactSection />
    

    <ServiceAccordion/>



      
    </>
  );
};

export default ContactPage;
