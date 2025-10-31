import { useParams } from "react-router-dom";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProductGrid } from "@/components/ProductGrid";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SizeFilter } from "@/components/SizeFilter";

const collectionTitles: Record<string, string> = {
  "sarees": "Sarees",
  "salwar-kameez": "Salwar Kameez",
  "lehenga": "Lehenga Choli",
  "palazzo-sets": "Palazzo Sets",
  "kurtis": "Designer Kurtis"
};

const collectionDescriptions: Record<string, string> = {
  "sarees": "Discover our exquisite collection of traditional and contemporary sarees",
  "salwar-kameez": "Elegant salwar kameez sets for every occasion",
  "lehenga": "Stunning lehenga cholis perfect for weddings and celebrations",
  "palazzo-sets": "Comfortable and stylish palazzo sets for modern women",
  "kurtis": "Trendy designer kurtis that blend tradition with contemporary style"
};

const Collection = () => {
  const { category } = useParams();
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const title = category ? collectionTitles[category] || "Collection" : "Collection";
  const description = category ? collectionDescriptions[category] || "" : "";

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4 text-center">
            {title}
          </h1>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {description}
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

export default Collection;
