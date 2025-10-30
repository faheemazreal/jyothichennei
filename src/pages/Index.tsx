import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Collections } from "@/components/Collections";
import { ProductGrid } from "@/components/ProductGrid";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Collections />
        
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-4xl font-playfair font-bold text-center mb-12">
            New Arrivals
          </h2>
          <ProductGrid limit={8} />
        </section>

        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Our Heritage
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For generations, Jyothi Textiles has been synonymous with Chennai's finest fabrics and craftsmanship. 
              Each piece tells a story of tradition, artistry, and the timeless elegance of Indian textiles. 
              From the looms to your wardrobe, we bring you the authentic essence of luxury.
            </p>
          </div>
        </section>

        <Newsletter />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
