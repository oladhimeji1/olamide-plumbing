import Hero from "@/components/Hero";
import BlogSection from "@/components/BlogSection";
import ClientLogos from "@/components/ClientSection";
import ContactSection from "@/components/ContactSection";
import ProjectsSlider from "@/components/ProjectSlider";
import QualityAssurance from "@/components/QualityAssurance";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <QualityAssurance />
      <Services />
      <ProjectsSlider />
      <BlogSection />
      <Testimonials />
      <ContactSection />
    </>
  );
}
