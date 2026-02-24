'use client'
import React from 'react';
import CtaBanner from '@/components/about/CtaBanner';
import ServiceTestimonials from '@/components/services/ServiceTestimonials';
import ServiceAccordion from '@/components/services/ServiceAccordion';
import ExpectCare from '@/components/services/ExpectCare';
import PatientCare from '@/components/services/PatientCare';
import ServiceContent from '@/components/services/ServiceContent';
import { useStaggerAnimation } from '@/hooks/useStaggerAnimation';

const ServicesDetail = () => {
    // Single call for the whole page: animates all data-sttr-wrapper / data-sttr-card
    useStaggerAnimation({
        stagger: 0.2,
        duration: 0.8,
        waitForPreloader: false,
        start: 'top 65%',
    });

    return (
        <div>

       <ServiceContent/>
       <PatientCare/>
       <ExpectCare/>
        <ServiceTestimonials/>
        <ServiceAccordion/>

        <CtaBanner/>

        </div>
    )
}

export default ServicesDetail;