import Image from "next/image"
import { FloatingCuisineSmall } from "./floating-cuisine"

export function AboutSection() {
  return (
    <section id="about" className="relative py-16 md:py-24 bg-[oklch(0.97_0.01_80)] overflow-hidden">
      {/* Floating Cuisine Decorations */}
      <FloatingCuisineSmall />

      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Chef Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative max-w-sm mx-auto lg:max-w-md">
              {/* Decorative Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl scale-75" />

              {/* Chef Image */}
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/img-20251206-wa0002.jpg"
                  alt="BelleFood Chef"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 md:bottom-4 md:right-0 bg-accent text-gray-900 px-4 py-2 md:px-6 md:py-3 rounded-full font-bold text-sm md:text-base shadow-xl transform rotate-6">
                Since 2020
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <p className="text-primary font-semibold tracking-wider mb-2 text-sm md:text-base">ABOUT US</p>
            <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 text-balance">
              Cooking with Love, <br className="hidden sm:block" />
              <span className="text-primary">Serving with Passion</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
              At BelleFood, we believe that great food brings people together. Our journey began with a simple mission:
              to deliver authentic, home-cooked Nigerian meals that warm the soul and satisfy the appetite.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              Every dish is prepared with the freshest ingredients, traditional recipes passed down through generations,
              and a whole lot of love. From our kitchen to your table — always hot, always delicious, always Belle.
            </p>

            <div className="flex flex-wrap gap-6 md:gap-8 justify-center lg:justify-start">
              <div className="text-center">
                <p className="font-sans text-3xl md:text-4xl font-bold text-primary">5+</p>
                <p className="text-gray-500 text-sm">Years Experience</p>
              </div>
              <div className="text-center">
                <p className="font-sans text-3xl md:text-4xl font-bold text-accent">10K+</p>
                <p className="text-gray-500 text-sm">Happy Customers</p>
              </div>
              <div className="text-center">
                <p className="font-sans text-3xl md:text-4xl font-bold text-primary">24/7</p>
                <p className="text-gray-500 text-sm">Delivery Service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
