import React from 'react'
import CtaBanner from '@/components/about/CtaBanner';
import ServiceTestimonials from '@/components/services/ServiceTestimonials';
import ServiceAccordion from '@/components/services/ServiceAccordion';
import ExpectCare from '@/components/services/ExpectCare';
import PatientCare from '@/components/services/PatientCare';
import ServiceContent from '@/components/services/ServiceContent';

const ServicesDetail = () => {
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