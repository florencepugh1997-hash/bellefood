import { MapPin, Phone, Instagram, Bike } from "lucide-react"
import { FloatingCuisineSmall } from "./floating-cuisine"
import { WHATSAPP_ORDER_URL } from "@/lib/constants"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Floating Cuisine Decorations */}
      <FloatingCuisineSmall />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, #333 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-primary font-semibold tracking-wider mb-2 text-sm md:text-base">GET IN TOUCH</p>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-balance">
            Location & <span className="text-primary">Contact</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Card */}
          <div className="bg-[oklch(0.97_0.01_80)] rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-100 shadow-lg">
            <h3 className="font-sans text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8">Contact Us</h3>

            <div className="space-y-5 md:space-y-6">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 md:w-12 md:h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs md:text-sm mb-1">LOCATION</p>
                  <p className="text-gray-900 font-medium text-sm md:text-base">Jihua Street Ikota</p>
                  <p className="text-gray-600 text-sm md:text-base">by Miskay Boutique</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 md:w-12 md:h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs md:text-sm mb-1">PHONE</p>
                  <a
                    href="tel:+2349137421838"
                    className="text-gray-900 font-medium hover:text-primary transition-colors text-sm md:text-base"
                  >
                    +234 9137421838
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 md:w-12 md:h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs md:text-sm mb-1">INSTAGRAM</p>
                  <a
                    href="https://instagram.com/bellefood01"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 font-medium hover:text-primary transition-colors text-sm md:text-base"
                  >
                    @bellefood01
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Info Card */}
          <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl md:rounded-3xl p-6 md:p-8 relative overflow-hidden">
            {/* Delivery Icon */}
            <div className="absolute top-4 right-4 md:top-6 md:right-6 w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex items-center justify-center">
              <Bike className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>

            <h3 className="font-sans text-xl md:text-2xl font-bold text-white mb-4 md:mb-6">24/7 Delivery</h3>
            <p className="text-white/90 text-sm md:text-base mb-6 md:mb-8 max-w-xs">
              We deliver fresh, hot meals to your doorstep any time of the day or night. No craving is too late!
            </p>

            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xl md:text-2xl">🏍️</span>
                <span className="text-white text-sm md:text-base">Fast & Reliable</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl md:text-2xl">📍</span>
                <span className="text-white text-sm md:text-base">Ikota & Surrounding Areas</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl md:text-2xl">🔥</span>
                <span className="text-white text-sm md:text-base">Always Hot & Fresh</span>
              </div>
            </div>

            {/* CTA */}
            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 md:mt-8 inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-white/90 transition-all hover:scale-105 shadow-lg text-sm md:text-base"
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5" />
              Order Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
