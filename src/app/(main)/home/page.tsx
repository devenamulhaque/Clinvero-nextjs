import HeroBanner from "@/components/home/HeroBanner";
import CounterSection from "@/components/home/CounterSection";
import ClinicalInnovation from "@/components/home/ClinicalInnovation";
import ServicesOverview from "@/components/home/ServicesOverview";
import PatientCenteredCare from "@/components/home/PatientCenteredCare";
import PatientStorySlider from "@/components/home/PatientStorySlider";
import DoctorsList from "@/components/home/DoctorsList";
import Departments from "@/components/home/Departments";
import PatientCare from "@/components/services/PatientCare";
import ContactSection from "@/components/contact/ContactSection";
import CtaBanner from "@/components/about/CtaBanner";
import LatestNews from "@/components/home/LatestNews";

const HomePage = () => {
  return (
    <>
    
      <HeroBanner />
      <CounterSection />
      <ClinicalInnovation />
      <ServicesOverview />
      <PatientCenteredCare />
      <PatientStorySlider />
      <DoctorsList />
      <Departments />
      <PatientCare/>
      <ContactSection/>
      <LatestNews />
      <CtaBanner />

    </>
  );
};

export default HomePage;
