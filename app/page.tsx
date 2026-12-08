import { AboutSection } from "@/components/AboutSection";
import { Catalog } from "@/components/Catalog";
import { CatalogProvider } from "@/components/CatalogContext";
import { CategoryTiles } from "@/components/CategoryTiles";
import { ContactBand } from "@/components/ContactBand";
import { FeaturedRow } from "@/components/FeaturedRow";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HorecaBand } from "@/components/HorecaBand";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { getAvailableAssets } from "@/lib/assets";

export default function HomePage() {
  const assetPaths = [
    "/brand/logo.svg",
    "/brand/logo-white.svg",
    "/brand/haccp.svg",
    "/brand/iso9001.svg",
    "/brand/fda.svg",
    "/hero/hero-1.jpg",
    "/hero/hero-2.jpg",
    "/hero/hero-3.jpg",
    "/hero/hero-1-mobile.jpg",
    "/hero/hero-2-mobile.jpg",
    "/hero/hero-3-mobile.jpg",
    "/about/company.jpg",
    ...CATEGORIES.map((category) => `/categories/${category.slug}.jpg`),
    ...PRODUCTS.map((product) => product.image),
  ];

  const availableAssets = getAvailableAssets(assetPaths);

  return (
    <CatalogProvider availableAssets={availableAssets}>
      <Header />
      <main>
        <Hero />
        <CategoryTiles />
        <FeaturedRow />
        <Catalog />
        <AboutSection />
        <HorecaBand />
        <ContactBand />
      </main>
      <Footer />
    </CatalogProvider>
  );
}
