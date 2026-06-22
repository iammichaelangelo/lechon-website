import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChefHat, Award, Clock } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative bg-black text-white py-20 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#fbbf24_10px,#fbbf24_20px)]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold">
              🔥 Authentic Filipino Lechon
            </div>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              The Most <span className="text-yellow-400">Delicious</span> Lechon in Town
            </h2>
            <p className="text-lg text-gray-300">
              Perfectly roasted, crispy skin, and tender meat. Made with traditional recipes and premium ingredients for an unforgettable taste experience.
            </p>
            
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
                <ChefHat className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-sm text-yellow-400">Expert Chefs</p>
              </div>
              <div className="text-center p-4 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
                <Award className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-sm text-yellow-400">Premium Quality</p>
              </div>
              <div className="text-center p-4 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
                <Clock className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-sm text-yellow-400">Fast Delivery</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button className="bg-yellow-400 text-black px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors font-semibold">
                Order Now
              </button>
              <button className="border-2 border-yellow-400 text-yellow-400 px-8 py-3 rounded-full hover:bg-yellow-400 hover:text-black transition-colors font-semibold">
                View Menu
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-yellow-400/20 rounded-full blur-3xl"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1603227441582-d076c3836f36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FzdGVkJTIwcGlnJTIwbGVjaG9ufGVufDF8fHx8MTc3MzEwODA2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Delicious Lechon"
              className="relative rounded-2xl shadow-2xl w-full h-auto border-4 border-yellow-400"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
