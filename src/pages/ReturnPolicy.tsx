import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const ReturnPolicy = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-8 text-center">
            Return & Refund Policy
          </h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-4 text-foreground">Our Commitment</h2>
              <p>
                At Jyothi Textiles, we want you to be completely satisfied with your purchase. 
                If for any reason you're not happy with your order, we're here to help with our 
                straightforward return and refund policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-4 text-foreground">Return Eligibility</h2>
              <p>Items are eligible for return if they meet the following conditions:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Return request made within 7 days of delivery</li>
                <li>Items are unused, unworn, and in original condition</li>
                <li>Original tags and packaging are intact</li>
                <li>Items are not custom-made or personalized</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-4 text-foreground">Non-Returnable Items</h2>
              <p>The following items cannot be returned:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Custom-made or tailored garments</li>
                <li>Items purchased during special sales or clearance events</li>
                <li>Innerwear and intimate apparel</li>
                <li>Items showing signs of wear or alteration</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-4 text-foreground">How to Initiate a Return</h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Contact us via email at contact@jyothitextiles.com or WhatsApp within 7 days of delivery</li>
                <li>Provide your order number and reason for return</li>
                <li>Wait for our team to approve your return request</li>
                <li>Pack the item securely in its original packaging</li>
                <li>Ship the item to the address provided by our team</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-4 text-foreground">Refund Process</h2>
              <p>Once we receive and inspect your returned item:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>We will notify you of the approval or rejection of your refund</li>
                <li>If approved, your refund will be processed within 7-10 business days</li>
                <li>Refunds will be issued to the original payment method</li>
                <li>Shipping charges are non-refundable unless the return is due to our error</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-4 text-foreground">Exchanges</h2>
              <p>
                We currently handle exchanges on a case-by-case basis. If you'd like to exchange an item 
                for a different size or color, please contact us and we'll do our best to accommodate your request 
                based on availability.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-4 text-foreground">Damaged or Defective Items</h2>
              <p>
                If you receive a damaged or defective item, please contact us immediately with photos of the damage. 
                We will arrange for a replacement or full refund, including return shipping costs.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-semibold mb-4 text-foreground">Contact Us</h2>
              <p>
                For any questions regarding returns or refunds, please reach out to us:
              </p>
              <p className="mt-2">
                Email: contact@jyothitextiles.com<br />
                WhatsApp: +91 XXX XXX XXXX<br />
                Address: Nungambakkam, Chennai
              </p>
            </section>

            <p className="text-sm mt-8">
              Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default ReturnPolicy;
