import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsappButton";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata = {
  title: {
    default:
      "Expert Plumbing Services & 24/7 Emergency Repairs in Abuja | Olamide Plumbing",
    template: "%s | Olamide Plumbing",
  },
  description:
    "Reliable, fast, and high-quality plumbing services in Abuja. Available 24/7 for urgent leaks, clogged drains, water heater installations, and borehole repairs across Gwarinpa, Wuse, Maitama, and Asokoro.",
  keywords: [
    "Plumber in Abuja",
    "Abuja plumbing services",
    "Emergency plumber Abuja",
    "Borehole repair Abuja",
    "Water heater installation Abuja",
    "Gwarinpa plumbing repair",
    "Wuse plumber",
    "Maitama plumbing maintenance",
    "Leak detection Abuja",
  ],
  authors: [{ name: "Olamide Plumbing" }],
  creator: "Olamide Plumbing",
  publisher: "Olamide Plumbing",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },

  openGraph: {
    title: "Expert Plumbing Services & 24/7 Emergency Repairs in Abuja",
    description:
      "Need a reliable plumber in Abuja? From sudden leaks to premium installations, our certified technicians are available 24/7.",
    url: "https://olamideplumbing.com",
    siteName: "Olamide Plumbing",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Expert Plumbing Services & 24/7 Emergency Repairs in Abuja | Olamide Plumbing",
    description:
      "Reliable, fast, and professional plumbing services across Abuja. Available 24/7 for emergency leaks, installations, and repairs.",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSans.className} h-full scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className=" min-h-full flex flex-col bg-white text-slate-900"
      >
        <Header />
        {children}
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
