import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-yellow-400 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xl">L</span>
              </div>
              <h3 className="text-xl font-bold">Lechon Haven</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Serving the most delicious and authentic Filipino lechon since 2015. Made with love and tradition.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-yellow-400/10 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-yellow-400/10 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-yellow-400/10 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-yellow-300 transition-colors">Home</a></li>
              <li><a href="#products" className="hover:text-yellow-300 transition-colors">Products</a></li>
              <li><a href="#partners" className="hover:text-yellow-300 transition-colors">Order Platforms</a></li>
              <li><a href="#reviews" className="hover:text-yellow-300 transition-colors">Reviews</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold mb-4">Our Products</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Whole Lechon</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Half Lechon</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Lechon Belly</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Lechon Sisig</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>123 Manila Street, Quezon City, Philippines</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+123456789" className="hover:text-yellow-300 transition-colors">+1 (234) 567-8900</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:info@lechonhaven.com" className="hover:text-yellow-300 transition-colors">info@lechonhaven.com</a>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm font-semibold mb-2">Operating Hours:</p>
              <p className="text-gray-400 text-sm">Daily: 9:00 AM - 9:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-yellow-400/20 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2026 Lechon Haven. All rights reserved. Made with ❤️ in the Philippines</p>
        </div>
      </div>
    </footer>
  );
}
