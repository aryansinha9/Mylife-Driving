import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Packages } from "@/components/sections/Packages";
import { AutomaticDrivingLessons } from "@/components/sections/AutomaticDrivingLessons";
import { FeaturedFAQs } from "@/components/sections/FeaturedFAQs";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Packages />
      <AutomaticDrivingLessons />
      <FeaturedFAQs />
      <Testimonials />
    </>
  );
}
