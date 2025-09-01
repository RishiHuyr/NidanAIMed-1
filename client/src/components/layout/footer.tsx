import { Heart, Twitter, Linkedin, Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">NIDAN AI</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              India's first AI-powered preliminary diagnostic system, making healthcare accessible and affordable for everyone.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-footer-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-footer-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-footer-github">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-footer-email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-about">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-features">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-pricing">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-support">Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-blog">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-privacy">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-terms">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-disclaimer">Medical Disclaimer</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-security">Data Security</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-footer-hipaa">HIPAA Compliance</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 NIDAN AI. All rights reserved. This is a preliminary diagnostic tool and should not replace professional medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
