import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { CartDrawer } from "./CartDrawer";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <ShoppingBag className="h-6 w-6 text-accent" />
            <span className="text-xl font-playfair font-semibold tracking-wide">
              Jyothi Textiles
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/shop" className="text-sm hover:text-accent transition-smooth">
              Shop
            </Link>
            <Link to="/collections/women" className="text-sm hover:text-accent transition-smooth">
              Women
            </Link>
            <Link to="/collections/men" className="text-sm hover:text-accent transition-smooth">
              Men
            </Link>
            <Link to="/about" className="text-sm hover:text-accent transition-smooth">
              About
            </Link>
            <Link to="/contact" className="text-sm hover:text-accent transition-smooth">
              Contact
            </Link>
          </div>

          <CartDrawer />
        </div>
      </div>
    </nav>
  );
};
