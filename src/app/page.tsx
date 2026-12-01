import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { MenuSection } from "@/components/MenuSection";
import { PupSection } from "@/components/PupSection";
import { SignaturesSection } from "@/components/SignaturesSection";
import { StorySection } from "@/components/StorySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { VisitSection } from "@/components/VisitSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <SignaturesSection />
        <StorySection />
        <PupSection />
        <MenuSection />
        <TestimonialsSection />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}

