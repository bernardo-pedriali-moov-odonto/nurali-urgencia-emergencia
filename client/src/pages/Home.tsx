import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ClinicDoctors, ClinicProof, EmergencyTriage, HowItWorks, ReviewsAndFaq, WhyNurali } from "@/components/sections/EmergencyJourney";
import { NossosTratamentos } from "@/components/sections/NossosTratamentos";
import { UrgencyContact } from "@/components/sections/UrgencyContact";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SeoMetadata } from "@/components/SeoMetadata";
import { StarDivider } from "@/components/SparkleDecor";

export default function Home() {
  return (
    <main className="min-h-[100dvh] font-sans">
      <SeoMetadata />
      <Navbar />
      <Hero />
      <EmergencyTriage />
      <StarDivider tone="light" className="-my-2.5 z-10" />
      <HowItWorks />
      <StarDivider tone="dark" className="-my-2.5 z-10" />
      <WhyNurali />
      <StarDivider tone="light" className="-my-2.5 z-10" />
      <ClinicProof />
      <StarDivider tone="light" className="-my-2.5 z-10" />
      <ClinicDoctors />
      <StarDivider tone="light" className="-my-2.5 z-10" />
      <NossosTratamentos />
      <StarDivider tone="dark" className="-my-2.5 z-10" />
      <Testimonials />
      <StarDivider tone="light" className="-my-2.5 z-10" />
      <ReviewsAndFaq />
      <StarDivider tone="dark" className="-my-2.5 z-10" />
      <UrgencyContact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
