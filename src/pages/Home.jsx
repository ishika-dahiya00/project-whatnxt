import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import WhoWeAre from "../components/WhoWeAre";
import FeaturesSection from "../components/FeaturesSection";
import CommunityBenefits from "../components/CommunityBenefits";
import PrepFeatures from "../components/PrepFeatures";
import UniversityExplorer from "../components/UniversityExplorer";
import CommunitiesSection from "../components/CommunitiesSection";
import TestimonialsSection from "../components/TestimonialsSection";
import Footer from "../components/Footer";
import dataSectionColors from "../assets/images/decorations/data-section-colors.svg.png";

const Home = () => {
  return (
    <div className="min-h-screen w-full bg-white">
      <Header />
      <HeroSection />
      <div className="relative">
        <div className="relative z-10">
          <WhoWeAre />
        </div>
        <img 
          src={dataSectionColors} 
          alt="" 
          className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none z-50 hidden lg:block"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <FeaturesSection />
        </div>
      </div>
      <CommunityBenefits />
      <PrepFeatures />
      <UniversityExplorer />
      <CommunitiesSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
};

export default Home;
