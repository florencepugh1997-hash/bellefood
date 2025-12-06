import { Star, User } from "lucide-react"
import { FloatingCuisineSmall } from "./floating-cuisine"

const reviews = [
  {
    name: "Ola Of Lagos.",
    review:
      "You dey house and hunger dey catch you? Order from BelleFood! As faras say na Lagos",
    rating: 5,
  },
  {
    name: "Sydney",
    review: "Their egusi soup is just like my mother's! Authentic taste and quick delivery. I'm a customer for life.",
    rating: 5,
  },
  {
    name: "Smart BM",
    review: "i finished eating at BelleFood and now my skin is FULL!",
    rating: 5,
  },
  {
    name: "Emeka N.",
    review: "Great food, great service. The okra soup with semo hit different! Keep up the good work Mitchy.",
    rating: 4,
  },
  {
    name: "Carter-Efe",
    review: "I just ordered my food from BelleFood, one of the best food in Lagos city. I must say I'm highly impressed. Highly recommend!",
    rating: 5,
  },
]

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative py-16 md:py-24 bg-white overflow-hidden">
      {/* Floating Cuisine Decorations */}
      <FloatingCuisineSmall />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-primary font-semibold tracking-wider mb-2 text-sm md:text-base">TESTIMONIALS</p>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-balance">
            What Our <span className="text-primary">Customers Say</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.slice(0, 3).map((review, index) => (
            <div
              key={index}
              className="bg-[oklch(0.97_0.01_80)] rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-100 hover:border-primary/30 transition-all hover:shadow-lg"
            >
              {/* Profile */}
              <div className="flex items-center gap-4 mb-4 md:mb-6">
                {/* Circle Profile Placeholder */}
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center border-2 border-gray-200">
                  <User className="w-7 h-7 md:w-8 md:h-8 text-gray-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-base md:text-base">{review.name}</h4>
                  {/* Star Rating */}
                  <div className="flex gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 md:w-4 md:h-4 ${i < review.rating ? "text-accent fill-accent" : "text-gray-200"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Text - Improved text visibility */}
              <p className="text-gray-700 leading-relaxed text-base md:text-base italic">
                &ldquo;{review.review}&rdquo;
              </p>
            </div>
          ))}
        </div>

        {/* Additional Reviews Row */}
        <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mt-6 md:mt-8 max-w-4xl mx-auto">
          {reviews.slice(3, 5).map((review, index) => (
            <div
              key={index}
              className="bg-[oklch(0.97_0.01_80)] rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-100 hover:border-primary/30 transition-all hover:shadow-lg"
            >
              <div className="flex items-center gap-4 mb-4 md:mb-6">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center border-2 border-gray-200">
                  <User className="w-7 h-7 md:w-8 md:h-8 text-gray-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-base md:text-base">{review.name}</h4>
                  <div className="flex gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 md:w-4 md:h-4 ${i < review.rating ? "text-accent fill-accent" : "text-gray-200"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed text-base md:text-base italic">
                &ldquo;{review.review}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
