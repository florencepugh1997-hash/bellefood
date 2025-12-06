import Image from "next/image"
import { Star } from "lucide-react"

const signatureDishes = [
  {
    name: "Suya Skewers",
    badge: "Most Popular",
    image: "/images/bestseller-1.jpg"
  },
  {
    name: "Noodles Special",
    badge: "Customer Favorite",
    image: "/images/bestseller-2.jpg"
  },
  {
    name: "Full Noodles Platter",
    badge: "New Arrival",
    image: "/images/bestseller-3.jpg"
  },
  {
    name: "Jollof Rice Combo",
    badge: "Best Seller",
    image: "/images/bestseller-4.jpg"
  },
]

export function SignatureDishes() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-primary font-semibold tracking-wider mb-2 text-sm md:text-base">SIGNATURE DISHES</p>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-balance">
            Our <span className="text-primary">Best Sellers</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {signatureDishes.map((dish, index) => (
            <div
              key={index}
              className="group relative bg-[oklch(0.97_0.01_80)] rounded-2xl md:rounded-3xl overflow-hidden border border-gray-100 hover:border-accent/50 transition-all hover:shadow-lg"
            >
              {/* Badge */}
              <div className="absolute top-3 right-3 md:top-4 md:right-4 z-10 bg-accent text-gray-900 px-2 py-1 md:px-3 rounded-full text-xs font-bold flex items-center gap-1">
                <Star className="w-3 h-3" fill="currentColor" />
                {dish.badge}
              </div>

              {/* Chef's Special Badge */}
              <div className="absolute top-3 left-3 md:top-4 md:left-4 z-10 bg-primary text-white px-2 py-1 md:px-3 rounded-full text-xs font-bold">
                Chef&apos;s Special
              </div>

              {/* Food Image */}
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Name */}
              <div className="p-4 md:p-6 text-center border-t border-gray-100">
                <h3 className="font-sans text-lg md:text-xl font-bold text-gray-900">{dish.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

