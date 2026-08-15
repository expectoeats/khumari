import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import PromoBanner from "@/components/home/PromoBanner";
import MenuSection from "@/components/home/MenuSection";
import GalleryStrip from "@/components/home/GalleryStrip";
import ReservationCTA from "@/components/ui/ReservationCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TestimonialSection />
      <PromoBanner />
      <MenuSection />
      <GalleryStrip />
      <ReservationCTA />
    </>
  );
}
