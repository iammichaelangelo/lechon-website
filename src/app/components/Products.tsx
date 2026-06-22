import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingBag, Users, Cake } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Whole Lechon",
    description: "Perfect for large gatherings and celebrations. Serves 20-25 people.",
    price: "₱8,500",
    weight: "8-10 kg",
    image: "https://images.unsplash.com/photo-1603227441582-d076c3836f36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FzdGVkJTIwcGlnJTIwbGVjaG9ufGVufDF8fHx8MTc3MzEwODA2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Users,
    popular: true
  },
  {
    id: 2,
    name: "Half Lechon",
    description: "Great for family gatherings. Serves 10-12 people.",
    price: "₱4,500",
    weight: "4-5 kg",
    image: "https://images.unsplash.com/photo-1650532826345-353a86334f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGxlY2hvbiUyMGRpc2h8ZW58MXx8fHwxNzczMTA4MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: ShoppingBag,
    popular: false
  },
  {
    id: 3,
    name: "Lechon Belly",
    description: "Premium belly cut with extra crispy skin. Serves 6-8 people.",
    price: "₱2,800",
    weight: "2-3 kg",
    image: "https://images.unsplash.com/photo-1624174503860-478619028ab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FzdGVkJTIwcG9yayUyMGZvb2R8ZW58MXx8fHwxNzczMTA4MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Cake,
    popular: true
  },
  {
    id: 4,
    name: "Lechon By the Kilo",
    description: "Order exactly what you need. Minimum 1kg order.",
    price: "₱850/kg",
    weight: "Min 1 kg",
    image: "https://images.unsplash.com/photo-1598546937882-4fa25fa29418?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBzZXJ2aWNlfGVufDF8fHx8MTc3MzEwODA2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: ShoppingBag,
    popular: false
  },
  {
    id: 5,
    name: "Lechon Sisig",
    description: "Chopped lechon with onions and peppers. Serves 4-5 people.",
    price: "₱450",
    weight: "500g",
    image: "https://images.unsplash.com/photo-1732259495388-af40b972c311?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRlcmluZyUyMHNlcnZpY2UlMjBmb29kfGVufDF8fHx8MTc3MzEwODA2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Cake,
    popular: true
  },
  {
    id: 6,
    name: "Lechon Paksiw",
    description: "Lechon stewed in sauce. Serves 3-4 people.",
    price: "₱380",
    weight: "500g",
    image: "https://images.unsplash.com/photo-1650532826345-353a86334f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGxlY2hvbiUyMGRpc2h8ZW58MXx8fHwxNzczMTA4MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: ShoppingBag,
    popular: false
  }
];

export function Products() {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Our <span className="text-yellow-500">Products</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Choose from our selection of perfectly roasted lechon, prepared fresh daily with authentic Filipino recipes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const IconComponent = product.icon;
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border-2 border-transparent hover:border-yellow-400 group"
              >
                {product.popular && (
                  <div className="absolute mt-4 ml-4 z-10 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                    ⭐ Popular
                  </div>
                )}
                <div className="relative overflow-hidden h-56">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <IconComponent className="w-5 h-5 text-yellow-500" />
                    <h3 className="text-xl font-bold text-black">{product.name}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-sm text-gray-500">Weight: {product.weight}</div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-2xl font-bold text-yellow-500">{product.price}</div>
                    <button className="bg-black text-yellow-400 px-6 py-2 rounded-full hover:bg-yellow-400 hover:text-black transition-colors font-semibold">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
