import Image from "next/image"
import { FloatingCuisineSmall } from "./floating-cuisine"
import { WHATSAPP_BASE_URL } from "@/lib/constants"

const menuItems = [
  {
    name: "Chicken & Fries",
    description: "Crispy fried chicken served with golden fries, plantain and vegetable stew",
    price: "₦3,500",
    image: "/images/menu-1.jpg",
  },
  {
    name: "Noodles & Chicken",
    description: "Savory stir-fried noodles with vegetables and grilled chicken",
    price: "₦2,500",
    image: "/images/menu-2.jpg",
  },
  {
    name: "Okra & Eba",
    description: "Delicious okra soup with smooth eba and assorted meat",
    price: "₦3,000",
    image: "/images/menu-3.jpg",
  },
  {
    name: "Rice, Beans & Stew",
    description: "Classic combination with rich spicy stew, fish and plantain",
    price: "₦2,500",
    image: "/images/menu-4.jpg",
  },
  {
    name: "Yam Porridge",
    description: "Delicious mashed yam with vegetables and palm oil",
    price: "₦2,000",
    image: "/images/menu-5.jpg",
  },
]

export function MenuSection() {
  return (
    <section id="menu" className="py-16 md:py-24 bg-[oklch(0.97_0.01_80)] relative overflow-hidden">
      {/* Floating Cuisine Decorations */}
      <FloatingCuisineSmall />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, #333 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-primary font-semibold tracking-wider mb-2 text-sm md:text-base">OUR MENU</p>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4 text-balance">
            Explore Our <span className="text-primary">Delicious Menu</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Each dish is crafted with love using the freshest ingredients. Served hot and tasty, every time.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="group bg-white rounded-2xl md:rounded-3xl overflow-hidden border border-gray-100 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Food Image */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-5 md:p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-sans text-lg md:text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <a
                    href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(`Hello BelleFood! I would like to order: ${item.name}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary/10 text-primary px-3 py-1 md:px-3 rounded-full text-sm md:text-sm font-semibold whitespace-nowrap ml-2 hover:bg-primary hover:text-white transition-colors cursor-pointer"
                  >
                    {item.price}
                  </a>
                </div>
                <p className="text-gray-700 text-sm md:text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}

          {/* Served Hot Badge Card */}
          <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex items-center justify-center mb-3 md:mb-4">
              <span className="text-3xl md:text-4xl">🍲</span>
            </div>
            <h3 className="font-sans text-xl md:text-2xl font-bold text-white mb-2">Served</h3>
            <p className="text-white/90 text-2xl md:text-3xl font-bold">Hot & Tasty</p>
          </div>
        </div>
      </div>
    </section>
  )
}

