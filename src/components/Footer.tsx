import { Link } from "react-router-dom";
import logo from "@/assets/logo.svg";
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const handleNavClick = () => {
    window.scrollTo(0, 0);
  };
  return <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Link to="/" onClick={handleNavClick}>
              <img src={logo} alt="Domera" className="h-8 mb-4" />
            </Link>
            <p className="text-muted-foreground text-sm">
              AI-powered receptionist that never misses a call. Professional, reliable, and always available.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" onClick={handleNavClick} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" onClick={handleNavClick} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" onClick={handleNavClick} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/try-it-out" onClick={handleNavClick} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Try It Out
                </Link>
              </li>
              <li>
                <Link to="/demo-request" onClick={handleNavClick} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Request a Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy-policy" onClick={handleNavClick} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" onClick={handleNavClick} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a className="text-muted-foreground hover:text-primary transition-colors text-sm" href="mailto:support@domera.app">support@domera.app</a>
              </li>
              <li>
                
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Domera. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;