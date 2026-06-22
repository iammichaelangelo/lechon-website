import { Smartphone, Bike, ShoppingBag, Globe } from "lucide-react";

const platforms = [
  {
    id: 1,
    name: "GrabFood",
    description: "Order directly through GrabFood app for fast delivery",
    icon: Smartphone,
    color: "bg-green-500",
    link: "#"
  },
  {
    id: 2,
    name: "Foodpanda",
    description: "Available on Foodpanda with exclusive deals",
    icon: Bike,
    color: "bg-pink-500",
    link: "#"
  },
  {
    id: 3,
    name: "LalaFood",
    description: "Quick delivery through LalaFood platform",
    icon: ShoppingBag,
    color: "bg-orange-500",
    link: "#"
  },
  {
    id: 4,
    name: "Our Website",
    description: "Order directly and get the best prices",
    icon: Globe,
    color: "bg-yellow-500",
    link: "#"
  }
];

export function Partners() {
  return (
    <section id="partners" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Order Through <span className="text-yellow-400">Our Partners</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get your favorite lechon delivered right to your doorstep through our trusted delivery partners
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {platforms.map((platform) => {
            const IconComponent = platform.icon;
            return (
              <div
                key={platform.id}
                className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-yellow-400/20 hover:border-yellow-400 transition-all duration-300 hover:transform hover:scale-105 text-center group"
              >
                <div className={`w-16 h-16 ${platform.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">{platform.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{platform.description}</p>
                <button className="bg-yellow-400 text-black px-6 py-2 rounded-full hover:bg-yellow-300 transition-colors font-semibold text-sm">
                  Order Now
                </button>
              </div>
            );
          })}
        </div>

        {/* Additional info */}
        <div className="bg-yellow-400 text-black rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">🎉 Special Promotion</h3>
          <p className="text-lg">
            Get 10% off on your first order through any of our partner platforms! Use code: <span className="font-bold">LECHON10</span>
          </p>
        </div>
      </div>
    </section>
  );
}
