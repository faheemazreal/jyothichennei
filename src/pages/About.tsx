import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-8 text-center">
            Our Story
          </h1>
          
          <div className="prose prose-lg max-w-none space-y-6">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Nestled in the heart of Nungambakkam, Chennai, Jyothi Textiles has been a beacon of 
              traditional Indian craftsmanship for generations. Our journey began with a simple vision: 
              to preserve the rich heritage of Indian textiles while embracing contemporary elegance.
            </p>

            <h2 className="text-3xl font-playfair font-semibold mt-12 mb-4">
              Heritage & Craftsmanship
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Every piece at Jyothi Textiles tells a story of meticulous craftsmanship. From the finest 
              silk sarees to intricately embroidered kurtas, each garment is a testament to the skilled 
              artisans who pour their heart and soul into their work.
            </p>

            <h2 className="text-3xl font-playfair font-semibold mt-12 mb-4">
              Our Commitment
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              We are committed to bringing you the finest quality fabrics and designs that honor our 
              cultural heritage while meeting contemporary standards of luxury and comfort. Each piece 
              is carefully curated to ensure it meets our exacting standards of excellence.
            </p>

            <h2 className="text-3xl font-playfair font-semibold mt-12 mb-4">
              Visit Us
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Experience the elegance in person at our boutique in Nungambakkam, Chennai. Our dedicated 
              team is always ready to help you find the perfect piece that resonates with your style 
              and celebrates Indian craftsmanship.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default About;
