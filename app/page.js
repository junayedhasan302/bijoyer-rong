import HeroSection from "@/components/hero/HeroSection";
import VictoryCountdown from "@/components/hero/VictoryCountdown";
import FeaturedTemplates from "@/components/home/FeaturedTemplates";
import BangladeshMapExperience from "@/components/home/BangladeshMapExperience";
import NationalFlagExperience from "@/components/home/NationalFlagExperience";
import TributeWall from "@/components/home/TributeWall";
import PhotoFramePreview from "@/components/home/PhotoFramePreview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VictoryCountdown />
      <FeaturedTemplates />
      <NationalFlagExperience />
      <BangladeshMapExperience />
      <TributeWall />
      <PhotoFramePreview />
    </>
  );
}
