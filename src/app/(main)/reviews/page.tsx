"use client";
import React from 'react'
import PageBanner from '@/components/shortCode/PageBanner';
import ReviewsSection from '@/components/reviews/ReviewsSection';
const ReviewsPage = () => {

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
