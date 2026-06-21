import ServicesPromo from "./pages/ServicePromo";
import ServiceList from "./pages/ServiceList";
import AppointmentBanner from "./pages/AppointmentBanner";
import PipeWorkPromo from "./pages/PipeWorkPromo";
import ServiceFeatures from "./pages/ServiceFeatures";
import ClientsTestimonials from "./pages/Testimonial";

export const metadata = {
  title: "Our Services",
  description:
    "Discover our comprehensive plumbing services, including residential, commercial, emergency repairs, and maintenance. Our expert team is dedicated to providing top-notch solutions for all your plumbing needs. Contact us today for reliable and efficient service.",
};

export default function Services() {
  return (
    <>
      <ServicesPromo />
      <ServiceList />
      <AppointmentBanner />
      <PipeWorkPromo />
      <ServiceFeatures />
      <ClientsTestimonials />
    </>
  );
}
