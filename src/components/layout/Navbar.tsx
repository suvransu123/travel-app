
import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary text-white text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <span className="hover:text-secondary cursor-pointer font-bold">FB</span>
              <span className="hover:text-secondary cursor-pointer font-bold">TW</span>
              <span className="hover:text-secondary cursor-pointer font-bold">IG</span>
            </div>
            <div className="hidden md:flex items-center gap-2 ml-4 border-l border-white/20 pl-4">
              <Mail size={14} /> info@travelapp.com
            </div>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <Phone size={14} /> +91 98765 43210
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
          <span className="bg-primary text-white p-1 rounded-lg">TA</span>
          TravelApp
        </Link>
        <nav className="hidden md:flex gap-8 font-medium text-gray-700">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <Link to="/destinations" className="hover:text-primary transition-colors">Destinations</Link>
          <Link to="/packages" className="hover:text-primary transition-colors">Packages</Link>
          <Link to="/about" className="hover:text-primary transition-colors">About Us</Link>
          <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>
        <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-full font-medium transition-colors hidden md:block">
          Enquire Now
        </button>
      </div>
    </header>
  );
}
