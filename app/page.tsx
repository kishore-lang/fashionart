import { HeroSection } from "@/components/home/HeroSection";
import { HomeImageCarousel } from "@/components/home/HomeImageCarousel";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { StatsSection } from "@/components/home/StatsSection";
import { WorldRecordBanner } from "@/components/home/WorldRecordBanner";
import { FounderSection } from "@/components/home/FounderSection";
import { InstagramReelsSection } from "@/components/home/InstagramReelsSection";
import { EventsTimeline } from "@/components/home/EventsTimeline";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Featured Designing & Tailoring Courses */}
      <FeaturedCourses />

      {/* 3. Achievements Counter (Count-up) */}
      <StatsSection />

      {/* 4. World Record Banner (URF 2022) */}
      <WorldRecordBanner />

      {/* 5. Campus & Atelier Image Carousel */}
      <HomeImageCarousel />

      {/* 6. Founder Section */}
      <FounderSection />

      {/* 7. Why Choose Us */}
      <WhyChooseUs />

      {/* 8. Trending Instagram Reels & Alumni Ateliers */}
      <InstagramReelsSection />

      {/* 9. Events Timeline */}
      <EventsTimeline />

      {/* 10. Testimonials Slider & Instagram Link */}
      <TestimonialsSection />
    </>
  );
}
