import Image from "next/image"
import { Sparkles } from "lucide-react"

export function AmbassadorSection() {
  return (
    <section className="py-16 md:py-24 bg-[oklch(0.97_0.01_80)] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,180,50,0.08)_0%,transparent_60%)]" />

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 text-3xl md:text-4xl animate-float opacity-30">✨</div>
      <div className="absolute bottom-20 right-10 text-3xl md:text-4xl animate-float-delay opacity-30">✨</div>
      <div className="absolute top-1/2 left-4 text-2xl animate-float opacity-20" style={{ animationDelay: "1s" }}>
        ⭐
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-primary font-semibold tracking-wider mb-2 text-sm md:text-base">BRAND AMBASSADOR</p>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-balance">
            Meet <span className="text-primary">Smart BM</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Ambassador Image */}
          <div className="relative max-w-sm mx-auto w-full">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl scale-75" />
            <div className="relative aspect-square rounded-3xl overflow-hidden border-4 border-primary/20 shadow-2xl">
              <Image
                src="/images/ambassador.jpg"
                alt="Smart BM - BelleFood Ambassador"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Quote Section */}
          <div className="text-center md:text-left">
            {/* Quote Sticker */}
            <div className="relative inline-block">
              <div className="bg-gradient-to-br from-accent to-[oklch(0.85_0.15_85)] p-6 md:p-8 rounded-3xl shadow-2xl shadow-accent/30 transform md:-rotate-2 hover:rotate-0 transition-transform">
                {/* Sparkle Icon */}
                <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-gray-800/80 mb-3 md:mb-4" />

                <p className="font-sans text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
                  &ldquo;Eat with BelleFood so that your skin will be full.&rdquo;
                </p>
                <p className="text-gray-700 font-semibold mt-3 md:mt-4 text-base md:text-lg">— Smart BM</p>
              </div>

              {/* Floating Decorations */}
              <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 w-8 h-8 md:w-10 md:h-10 bg-primary rounded-full flex items-center justify-center text-lg md:text-xl animate-bounce">
                🔥
              </div>
              <div className="absolute -bottom-3 -left-3 md:-bottom-4 md:-left-4 w-6 h-6 md:w-8 md:h-8 bg-secondary rounded-full flex items-center justify-center text-sm md:text-base">
                ❤️
              </div>
            </div>

            <p className="text-gray-600 mt-6 md:mt-8 max-w-md mx-auto md:mx-0 text-sm md:text-base">
              Smart BM believes in the power of good food. Join him and thousands of satisfied customers enjoying the
              BelleFood experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
