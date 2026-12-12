import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

const Footer = () => (
  <footer className="border-t border-border/50 bg-card py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <BrandLogo className="mb-4" markClassName="h-8 w-8" compact />
          <p className="text-sm text-muted-foreground">Premium streaming & VPN subscriptions at affordable prices.</p>
          <a href="mailto:globaliptvsubs@gmail.com" className="mt-3 inline-block text-sm font-medium text-foreground transition-colors hover:text-primary">
            globaliptvsubs@gmail.com
          </a>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Services</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span>Netflix</span>
            <span>Amazon Prime</span>
            <span>NordVPN</span>
            <span>Surfshark</span>
          </div>
        </div>
      </div>
      <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Global IPTV Subs. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
