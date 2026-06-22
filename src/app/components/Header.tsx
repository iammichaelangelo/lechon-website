import { Phone, Mail, ShoppingCart } from "lucide-react";

export function Header() {
  return (
    <header className="bg-black text-yellow-400 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="border-b border-yellow-400/20 py-2 hidden md:flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <a href="tel:+123456789" className="flex items-center gap-2 hover:text-yellow-300 transition-colors">
              <Phone className="w-4 h-4" />
              <span>+1 (234) 567-8900</span>
            </a>
            <a href="mailto:info@lechonhaven.com" className="flex items-center gap-2 hover:text-yellow-300 transition-colors">
              <Mail className="w-4 h-4" />
              <span>info@lechonhaven.com</span>
            </a>
          </div>
          <div className="text-yellow-400/80">Open Daily: 9AM - 9PM</div>
        </div>

        {/* Main navigation */}
        <nav className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xl">L</span>
            </div>
            <h1 className="text-2xl font-bold">Lechon Haven</h1>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="hover:text-yellow-300 transition-colors">Home</a>
            <a href="#products" className="hover:text-yellow-300 transition-colors">Products</a>
            <a href="#partners" className="hover:text-yellow-300 transition-colors">Order Platforms</a>
            <a href="#reviews" className="hover:text-yellow-300 transition-colors">Reviews</a>
          </div>

          <button className="bg-yellow-400 text-black px-6 py-2 rounded-full hover:bg-yellow-300 transition-colors flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Order Now</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
