import ContactForm from "./ContactForm";
import FullscreenMap from "./ContactMap";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with us for any inquiries or support.",
};

export default function ContactPage() {
  return (
    <>
      <ContactForm />
      {/* <FullscreenMap /> */}
    </>
  );
}
