import HeroSection from "@/components/sections/hero-section";
import ManifestoSection from "@/components/sections/manifesto-section";
import ProductIndexSection from "@/components/sections/product-index-section";
import HorizontalShowcase from "@/components/sections/horizontal-showcase";
import EditorialSection from "@/components/sections/editorial-section";
import CategoriesSection from "@/components/sections/categories-section";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ManifestoSection />
      <ProductIndexSection />
      <HorizontalShowcase />
      <EditorialSection />
      <CategoriesSection />
    </main>
  );
}
