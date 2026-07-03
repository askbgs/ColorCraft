import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";

// Below-the-fold sections are code-split & lazy loaded for performance
const WhyChooseUs = dynamic(() => import("@/components/WhyChooseUs"));
const Gallery = dynamic(() => import("@/components/Gallery"));
const Process = dynamic(() => import("@/components/Process"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const Stats = dynamic(() => import("@/components/Stats"));
const Brands = dynamic(() => import("@/components/Brands"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));
const FloatingButtons = dynamic(() => import("@/components/FloatingButtons"));
const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"));
const CustomCursor = dynamic(() => import("@/components/CustomCursor"));
const Preloader = dynamic(() => import("@/components/Preloader"));

export default function HomePage() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Process />
        <Testimonials />
        <Stats />
        <Brands />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
