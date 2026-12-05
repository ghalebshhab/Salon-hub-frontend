import AssistantPicksSection from "../components/AssistantPicksSection.jsx";
import CareerSection from "../components/CareerSection.jsx";
import HomeCtaSection from "../components/HomeCtaSection.jsx";
import HomeFaqSection from "../components/HomeFaqSection.jsx";
import HomeHero from "../components/HomeHero.jsx";
import OwnerExperienceSection from "../components/OwnerExperienceSection.jsx";
import PlatformFeaturesSection from "../components/PlatformFeaturesSection.jsx";
import SalonDiscoverySection from "../components/SalonDiscoverySection.jsx";
import useSalonShowcase from "../../salons/hooks/useSalonShowcase.js";

function Home() {
  // One request feeds the hero collage and the salon list.
  const showcase = useSalonShowcase({ toastErrors: false });

  return (
    <div className="editorial-home">
      <HomeHero salons={showcase.salons} loading={showcase.loading} />
      <SalonDiscoverySection showcase={showcase} />
      <AssistantPicksSection />
      <PlatformFeaturesSection />
      <OwnerExperienceSection />
      <CareerSection />
      <HomeFaqSection />
      <HomeCtaSection />
    </div>
  );
}

export default Home;
