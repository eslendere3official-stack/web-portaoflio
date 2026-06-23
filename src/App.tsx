import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import Header from "./components/Header";
import Hero from "./components/Hero";
import BentoGrid from "./components/BentoGrid";
import Services from "./components/Services";
import WorkPortfolio from "./components/WorkPortfolio";
import Testimonials from "./components/Testimonials";
import AboutMe from "./components/AboutMe";
import ClientCarousel from "./components/ClientCarousel";
import Footer from "./components/Footer";
import ScrollProgressBar from "./components/ScrollProgressBar";
import UpButton from "./components/UpButton";
import WhatsAppButton from "./components/WhatsAppButton";
import LegalModal from "./components/LegalModal";
import CookieBanner from "./components/CookieBanner";
import { LegalPageType } from "./types";

// Register ScrollTrigger initially
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalPageType | null>(null);
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll with fluid, professional parameters
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => 1 - Math.pow(1 - t, 3), // Smooth cubic out easing for a responsive, natural deceleration
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    // Expose lenis instance globally for smooth scrolling from headers and buttons
    (window as any).lenis = lenis;

    // 2. Map Lenis events to GSAP ScrollTrigger updates
    lenis.on("scroll", ScrollTrigger.update);

    // 3. Coordinate updates with a native requestAnimationFrame loop
    // Running in native RAF matches the browser's exact repaint vsync and eliminates micro-lag inside iframes.
    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Initial ScrollTrigger reflow and layout settling listeners
    const handleLoad = () => {
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);
    };

    window.addEventListener("load", handleLoad);
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 800);

    // 4. Cleanup on unmount
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      (window as any).lenis = undefined;
      window.removeEventListener("load", handleLoad);
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div id="experience-canvas-root" className="relative min-h-screen bg-[#030303] text-white selection:bg-purple-500/30 selection:text-white">
      {/* Pinned Top Viewport Page Progress Bar */}
      <ScrollProgressBar />


      {/* Architectural Sticky Navigation Bar */}
      <Header />

      {/* Main Continuous Single Page Experience Section */}
      <main className="relative w-full overflow-hidden">
        {/* Section 1: Dynamic Parallax Hero */}
        <Hero />

        {/* Section 2: Biographical About Me Segment (Opposite scrolling marquee) */}
        <AboutMe />

        {/* Section 2.5: Infinite client scrolling carousel */}
        <ClientCarousel />

        {/* Section 3: Metric Bento Grid */}
        <BentoGrid />

        {/* Section 4: Vertical-to-Horizontal Steer Services */}
        <Services />

        {/* Section 5: Case Study & High Impact Portfolio */}
        <WorkPortfolio />

        {/* Section 5.5: Worldwide Client Testimonials Infinite Marquees */}
        <Testimonials />

        {/* Section 6: Massive Final Closing Slogan CTA and Footer */}
        <Footer onOpenLegal={(type) => setActiveLegalModal(type)} />
      </main>

      {/* Back to Top Interactive Button */}
      <UpButton />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Interactive Cookie Consent Banner */}
      <CookieBanner onOpenCookiesPolicy={() => setActiveLegalModal("cookies")} />

      {/* Dynamic Full Screen Legal Documents Overlay Modal Custom Panel */}
      <LegalModal type={activeLegalModal} onClose={() => setActiveLegalModal(null)} />
    </div>
  );
}
