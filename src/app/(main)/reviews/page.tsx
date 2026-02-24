"use client";

import React from 'react';
import PageBanner from '@/components/shortCode/PageBanner';
import ReviewsSection from '@/components/reviews/ReviewsSection';
import { useStaggerAnimation } from '@/hooks/useStaggerAnimation';

const ReviewsPage = () => {
  // Single call for the whole page: animates all data-sttr-wrapper / data-sttr-card (banner + reviews section)
  useStaggerAnimation({
    stagger: 0.2,
    duration: 0.8,
    waitForPreloader: false,
    start: 'top 66%',
  });

  return (
    <>

      <PageBanner
        title="Customer Reviews"
        description="Dive into the stories of real patients and caregivers. Explore every experience, insight, and positive outcome that defines the Clinvero."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Reviews" },
        ]}
        backgroundImage="/images/reviews/reviews-banner.png"
      />
      
      <ReviewsSection />


    </>
  );
};

export default ReviewsPage;
