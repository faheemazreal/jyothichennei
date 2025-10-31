import { Link } from "react-router-dom";
import { CartDrawer } from "./CartDrawer";
import logo from "@/assets/jyothi-logo.png";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Jyothi Textiles" className="h-10 w-auto" />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/shop" className="text-sm hover:text-accent transition-smooth">
              All Collections
            </Link>
            <Link to="/collections/sarees" className="text-sm hover:text-accent transition-smooth">
              Sarees
            </Link>
            <Link to="/collections/salwar-kameez" className="text-sm hover:text-accent transition-smooth">
              Salwar Kameez
            </Link>
            <Link to="/collections/lehenga" className="text-sm hover:text-accent transition-smooth">
              Lehenga
            </Link>
            <Link to="/collections/palazzo-sets" className="text-sm hover:text-accent transition-smooth">
              Palazzo Sets
            </Link>
            <Link to="/collections/kurtis" className="text-sm hover:text-accent transition-smooth">
              Kurtis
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
