"use client";

import React from "react";
import PageBanner from "@/components/shortCode/PageBanner";
import AboutDetails from "@/components/about/AboutDetails";
import IntroImageSection from "@/components/about/IntroImageSection";
import AboutCounterSection from "@/components/about/AboutCounterSection";
import CoreValuesSection from "@/components/about/CoreValuesSection";
import TeamSection from "@/components/about/TeamSection";
import CtaBanner from "@/components/about/CtaBanner";
import { useStaggerAnimation } from "@/hooks/useStaggerAnimation";

/**
 * About Page
 *
 * Displays information about Clinvero including:
 * - Mission & Vision
 * - Intro image, stats, core values
 * - Team members showcase
 * - CTA banner
 *
 * All sections are modular and reusable components.
 */

const AboutPage = () => {
  // Single call for the whole page: animates all data-sttr-wrapper / data-sttr-card sections
  useStaggerAnimation({
    stagger: 0.1,
    duration: 0.8,
    waitForPreloader: false,
    start: "top 70%",
  });

  return (
    <>
      <PageBanner
        title="About Us"
        description="Meet the pioneers driving intelligent healthcare. Discover our commitment to clinical excellence, and innovative technology solutions."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        backgroundImage="/images/about/hero-banner.png"
      />

      <AboutDetails />
      
      <div className="border-t border-card-border pb-7.5 md:pb-10 lg:pb-15 xl:pb-20 2xl:pb-28" />

      <IntroImageSection />

      <AboutCounterSection />

      <CoreValuesSection />

      <TeamSection />

      <CtaBanner />
    </>
  );
}

export default AboutPage;
