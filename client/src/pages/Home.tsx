import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ClinicDoctors, ClinicProof, EmergencyTriage, HowItWorks, ReviewsAndFaq, WhyNurali } from "@/components/sections/EmergencyJourney";
import { NossosTratamentos } from "@/components/sections/NossosTratamentos";
import { UrgencyContact } from "@/components/sections/UrgencyContact";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SeoMetadata } from "@/components/SeoMetadata";

export default function Home() {
  return (
    <main className="min-h-[100dvh] font-sans">
      <SeoMetadata />
      <Navbar />
      <Hero />
      <EmergencyTriage />
      <HowItWorks />
      <WhyNurali />
      <ClinicProof />
      <ClinicDoctors />
      <NossosTratamentos />
      <ReviewsAndFaq />
      <UrgencyContact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
