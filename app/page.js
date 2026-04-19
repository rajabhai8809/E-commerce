import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import ProductCarousel from "@/components/ProductCarousel";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="min-h-screen selection:bg-black selection:text-white">
        <Navbar />
        <Hero />
        <ProductGrid />
        <div className="img">
          <Image src="/bag3.jpg" width={1920} height={1080} alt="LV" />
        </div>
        <ProductCarousel title="Monogram Archive" gender="Men" />
        <div className="img">
          <Image src="/SG_Carryall_DI3.avif" width={1920} height={1080} alt="LV" />
        </div>
        <ProductCarousel title="Monogram Signature Bags" gender="Women" />
        <Footer />
      </main>
    </>
  );
}
