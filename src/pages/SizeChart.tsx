import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const SizeChart = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-8 text-center">
            Size Chart
          </h1>
          
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-6">Women's Clothing</h2>
              <div className="overflow-x-auto">
                <table className="w-full border border-border rounded-lg overflow-hidden">
                  <thead className="bg-secondary">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold">Size</th>
                      <th className="px-6 py-3 text-left font-semibold">Bust (inches)</th>
                      <th className="px-6 py-3 text-left font-semibold">Waist (inches)</th>
                      <th className="px-6 py-3 text-left font-semibold">Hips (inches)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-border">
                      <td className="px-6 py-4">S</td>
                      <td className="px-6 py-4">32-34</td>
                      <td className="px-6 py-4">26-28</td>
                      <td className="px-6 py-4">34-36</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="px-6 py-4">M</td>
                      <td className="px-6 py-4">34-36</td>
                      <td className="px-6 py-4">28-30</td>
                      <td className="px-6 py-4">36-38</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="px-6 py-4">L</td>
                      <td className="px-6 py-4">36-38</td>
                      <td className="px-6 py-4">30-32</td>
                      <td className="px-6 py-4">38-40</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="px-6 py-4">XL</td>
                      <td className="px-6 py-4">38-40</td>
                      <td className="px-6 py-4">32-34</td>
                      <td className="px-6 py-4">40-42</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="px-6 py-4">XXL</td>
                      <td className="px-6 py-4">40-42</td>
                      <td className="px-6 py-4">34-36</td>
                      <td className="px-6 py-4">42-44</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-6">How to Measure</h2>
              <div className="space-y-4 text-muted-foreground">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Bust</h3>
                  <p>Measure around the fullest part of your bust, keeping the tape parallel to the floor.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Waist</h3>
                  <p>Measure around your natural waistline, keeping the tape comfortably loose.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Hips</h3>
                  <p>Measure around the fullest part of your hips, approximately 8 inches below your waist.</p>
                </div>
              </div>
            </section>

            <section className="bg-secondary/30 rounded-lg p-6">
              <h3 className="font-semibold mb-2">Need Help?</h3>
              <p className="text-muted-foreground mb-4">
                If you're unsure about sizing or need personalized assistance, our team is here to help.
              </p>
              <p className="text-sm text-muted-foreground">
                Contact us via WhatsApp or email at contact@jyothitextiles.com
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default SizeChart;
