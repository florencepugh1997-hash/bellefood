import { Flame, Truck, Utensils, Heart } from "lucide-react"
import { FloatingCuisineSmall } from "./floating-cuisine"

const values = [
  {
    icon: Flame,
    title: "Always Hot & Fresh",
    description: "Every meal is prepared fresh and delivered piping hot to your doorstep.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and reliable delivery service available 24/7 across Ikota and beyond.",
  },
  {
    icon: Utensils,
    title: "Delicious Variety",
    description: "Wide range of authentic Nigerian dishes to satisfy every craving.",
  },
  {
    icon: Heart,
    title: "Affordable & Healthy",
    description: "Quality food at prices that won't break the bank, made with wholesome ingredients.",
  },
]

export function WhyBelleFood() {
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      {/* Floating Cuisine Decorations */}
      <FloatingCuisineSmall />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-primary font-semibold tracking-wider mb-2 text-sm md:text-base">WHY CHOOSE US</p>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-balance">
            Why <span className="text-primary">BelleFood?</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group relative bg-[oklch(0.97_0.01_80)] rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-100 hover:border-primary/30 transition-all hover:transform hover:scale-105 hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Icon */}
              <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary to-secondary rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-primary/30">
                <value.icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>

              <h3 className="font-sans text-xl md:text-xl font-bold text-gray-900 mb-3 md:mb-3">{value.title}</h3>
              <p className="text-gray-700 text-base md:text-base leading-relaxed">{value.description}</p>

              <span className="absolute top-4 right-4 md:top-6 md:right-6 font-sans text-5xl font-bold text-gray-200 group-hover:text-primary/20 transition-colors">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
