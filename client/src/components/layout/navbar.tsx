import { Link, useLocation } from "wouter";
import { Heart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { authService } from "@/lib/auth";

export default function Navbar() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState("English");
  const user = authService.getUser();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    authService.logout();
    window.location.href = '/';
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 border-b border-border transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md' : 'bg-white/90 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-primary">NIDAN AI</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {location === '/' ? (
              <>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="nav-link text-muted-foreground hover:text-primary"
                  data-testid="button-nav-home"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('features')} 
                  className="nav-link text-muted-foreground hover:text-primary"
                  data-testid="button-nav-features"
                >
                  Features
                </button>
                <button 
                  onClick={() => scrollToSection('dashboard')} 
                  className="nav-link text-muted-foreground hover:text-primary"
                  data-testid="button-nav-dashboard"
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => scrollToSection('reports')} 
                  className="nav-link text-muted-foreground hover:text-primary"
                  data-testid="button-nav-reports"
                >
                  Reports
                </button>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="nav-link text-muted-foreground hover:text-primary"
                  data-testid="button-nav-contact"
                >
                  Contact
                </button>
              </>
            ) : (
              <>
                <Link href="/" className="nav-link text-muted-foreground hover:text-primary" data-testid="link-nav-home">
                  Home
                </Link>
                <Link href="/dashboard" className="nav-link text-muted-foreground hover:text-primary" data-testid="link-nav-dashboard">
                  Dashboard
                </Link>
                <Link href="/reports" className="nav-link text-muted-foreground hover:text-primary" data-testid="link-nav-reports">
                  Reports
                </Link>
                <Link href="/contact" className="nav-link text-muted-foreground hover:text-primary" data-testid="link-nav-contact">
                  Contact
                </Link>
              </>
            )}
            
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-sm text-muted-foreground border-none outline-none"
              data-testid="select-language"
            >
              <option value="English">English</option>
              <option value="हिंदी">हिंदी</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground" data-testid="text-user-name">
                  {user.firstName} {user.lastName}
                </span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleLogout}
                  data-testid="button-logout"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Link href="/auth" className="text-sm text-muted-foreground hover:text-primary" data-testid="link-login">
                  Login
                </Link>
                <Link href="/auth" data-testid="link-get-started">
                  <Button className="btn-primary text-white px-4 py-2 rounded-lg text-sm font-medium">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
            
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-white/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {location === '/' ? (
                <>
                  <button 
                    onClick={() => scrollToSection('home')} 
                    className="block px-3 py-2 text-muted-foreground hover:text-primary"
                    data-testid="button-mobile-home"
                  >
                    Home
                  </button>
                  <button 
                    onClick={() => scrollToSection('features')} 
                    className="block px-3 py-2 text-muted-foreground hover:text-primary"
                    data-testid="button-mobile-features"
                  >
                    Features
                  </button>
                  <button 
                    onClick={() => scrollToSection('dashboard')} 
                    className="block px-3 py-2 text-muted-foreground hover:text-primary"
                    data-testid="button-mobile-dashboard"
                  >
                    Dashboard
                  </button>
                  <button 
                    onClick={() => scrollToSection('reports')} 
                    className="block px-3 py-2 text-muted-foreground hover:text-primary"
                    data-testid="button-mobile-reports"
                  >
                    Reports
                  </button>
                  <button 
                    onClick={() => scrollToSection('contact')} 
                    className="block px-3 py-2 text-muted-foreground hover:text-primary"
                    data-testid="button-mobile-contact"
                  >
                    Contact
                  </button>
                </>
              ) : (
                <>
                  <Link href="/" className="block px-3 py-2 text-muted-foreground hover:text-primary" data-testid="link-mobile-home">
                    Home
                  </Link>
                  <Link href="/dashboard" className="block px-3 py-2 text-muted-foreground hover:text-primary" data-testid="link-mobile-dashboard">
                    Dashboard
                  </Link>
                  <Link href="/reports" className="block px-3 py-2 text-muted-foreground hover:text-primary" data-testid="link-mobile-reports">
                    Reports
                  </Link>
                  <Link href="/contact" className="block px-3 py-2 text-muted-foreground hover:text-primary" data-testid="link-mobile-contact">
                    Contact
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
