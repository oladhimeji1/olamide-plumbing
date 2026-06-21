import ClientLogos from "@/components/ClientSection";
import AboutHero from "./pages/AboutHero";
import CompanyStats from "./pages/CompanyStats";
import WorkExamples from "./pages/WorkExample";
import AppointmentBanner from "@/app/our-services/pages/AppointmentBanner";
import OurTeam from "./pages/OurTeam";
import FAQ from "./pages/AboutFaq";

export const metadata = {
  title: "About Us ",
  description:
    "Learn more about our company, our mission, and the team behind our success. We are dedicated to providing exceptional services and building lasting relationships with our clients.",
};

export default function About() {
  return (
    <>
      <AboutHero />
      <CompanyStats />
      <WorkExamples />
      <OurTeam />
      <ClientLogos />
      <FAQ />
      <AppointmentBanner />
    </>
  );
}
