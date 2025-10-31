import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProductGrid } from "@/components/ProductGrid";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SizeFilter } from "@/components/SizeFilter";

const Shop = () => {
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4 text-center">
            All Collections
          </h1>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Discover our complete range of luxury Indian women's clothing
          </p>
          
          <SizeFilter selectedSizes={selectedSizes} onSizeToggle={handleSizeToggle} />
          
          <ProductGrid limit={50} />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Shop;
