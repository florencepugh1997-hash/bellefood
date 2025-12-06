import Image from "next/image"
import { Heart, Crown, Sparkles } from "lucide-react"

export function CeoSection() {
    return (
        <section className="py-16 md:py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    {/* Image Column */}
                    <div className="relative order-2 md:order-1">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-[2rem] transform rotate-3 scale-105 blur-2xl" />
                        <div className="relative aspect-[3/4] md:aspect-square rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl">
                            <Image
                                src="/images/ceo-king-mitchy.jpg"
                                alt="Mukoro Michelle aka King Mitchy - CEO of BelleFood"
                                fill
                                className="object-cover"
                            />

                            {/* Floating Badge */}
                            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                                <Crown className="w-5 h-5 text-accent fill-accent" />
                                <span className="font-bold text-gray-900 text-sm">King Mitchy</span>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg animate-bounce-slow">
                            <Heart className="w-6 h-6 fill-current" />
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="order-1 md:order-2 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                            <Sparkles className="w-4 h-4" />
                            <span>MEET THE FOUNDER</span>
                        </div>

                        <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            Mukoro Michelle <br />
                            <span className="text-primary">aka King Mitchy</span>
                        </h2>

                        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p>
                                The visionary behind BelleFood, King Mitchy is not just a culinary entrepreneur but a dedicated philanthropist with a heart of gold.
                            </p>
                            <p>
                                Her passion goes beyond serving delicious meals; she is committed to giving back to the community and making a positive impact in people's lives. Through BelleFood, she combines her love for food with her mission to serve humanity.
                            </p>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
                            <div className="px-6 py-3 bg-[oklch(0.97_0.01_80)] rounded-2xl border border-gray-100 flex items-center gap-3">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-xl">👑</div>
                                <div className="text-left">
                                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Role</p>
                                    <p className="font-bold text-gray-900">CEO & Founder</p>
                                </div>
                            </div>

                            <div className="px-6 py-3 bg-[oklch(0.97_0.01_80)] rounded-2xl border border-gray-100 flex items-center gap-3">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-xl">❤️</div>
                                <div className="text-left">
                                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Passion</p>
                                    <p className="font-bold text-gray-900">Philanthropy</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
