import { ConsultationSection } from "@/components/blocks/ConsultationSection";
import { FaqSection } from "@/components/blocks/FaqSection";
import { FooterSection } from "@/components/blocks/FooterSection";
import { GallerySection } from "@/components/blocks/GallerySection";
import { Header } from "@/components/blocks/Header";
import { HeroSection } from "@/components/blocks/HeroSection";
import { ProductSection } from "@/components/blocks/ProductSection";
import { ServiceSection } from "@/components/blocks/ServiceSection";
import { TrainingSection } from "@/components/blocks/TrainingSection";
import { faqs, products, services } from "@/data/home";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServiceSection items={services} />
        <ConsultationSection />
        <ProductSection items={products} />
        <TrainingSection />
        <GallerySection />
        <FaqSection items={faqs} />
      </main>
      <FooterSection />
    </>
  );
}
