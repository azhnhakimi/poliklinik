import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import OurStorySection from "../components/OurStorySection";
import CoreServicesSection from "../components/CoreServicesSection";
import HealthServicesSection from "../components/HealthServicesSection";
import StatisticsSection from "../components/StatisticsSection";
import SpecialitySection from "../components/SpecialitySection";
import WorkingProcess from "../components/WorkingProcess";
import MakeAppointmentSection from "../components/MakeAppointmentSection";
import ArticleSection from "../components/ArticleSection";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <>
      <div className="flex flex-col bg-[var(--background-color)]">
        <Navbar />
        <HeroSection />
        <OurStorySection />
        <CoreServicesSection />
        <div className="border-1 border-[#80ABB2] w-[80%] mx-auto my-3"></div>
        <HealthServicesSection />
        <StatisticsSection />
        <SpecialitySection />
        <WorkingProcess />
        <MakeAppointmentSection />
        <ArticleSection />
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
