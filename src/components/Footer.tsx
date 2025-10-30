import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4">Jyothi Textiles</h3>
            <p className="text-sm text-muted-foreground">
              Crafting elegance since Chennai's textile heritage.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/collections/women" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                  Women's Wear
                </Link>
              </li>
              <li>
                <Link to="/collections/men" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                  Men's Wear
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                  All Collections
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Information</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/size-chart" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                  Size Chart
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                  Return Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-smooth">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-smooth">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="mailto:contact@jyothitextiles.com" className="text-muted-foreground hover:text-accent transition-smooth">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Nungambakkam, Chennai</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+91 XXX XXX XXXX</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Jyothi Textiles. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
