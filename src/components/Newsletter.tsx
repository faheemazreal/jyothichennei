import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for joining our circle of elegance!");
      setEmail("");
    }
  };

  return (
    <section className="bg-secondary py-16">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
          Join Our Circle of Elegance
        </h2>
        <p className="text-muted-foreground mb-8">
          Subscribe to receive exclusive updates on new collections and special offers
        </p>
        
        <form onSubmit={handleSubmit} className="flex gap-4 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1"
          />
          <Button type="submit" className="bg-accent hover:bg-accent/90">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};
