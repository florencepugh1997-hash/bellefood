import Image from "next/image"
import { ExternalLink } from "lucide-react"

export function GlovoSection() {
    return (
        <section className="py-16 md:py-24 bg-[#FFC244] relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* Content */}
                    <div className="text-center md:text-left order-2 md:order-1">
                        <div className="inline-block bg-black text-[#FFC244] px-4 py-1 rounded-full text-sm font-bold mb-6 animate-pulse">
                            NOW AVAILABLE
                        </div>

                        <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold text-black mb-6 leading-tight">
                            Order BelleFood on <br />
                            <span className="text-white drop-shadow-md">Glovo App!</span>
                        </h2>

                        <p className="text-black/80 text-lg md:text-xl mb-8 font-medium max-w-lg mx-auto md:mx-0">
                            Get your favorite meals delivered straight to your doorstep with Glovo. Fast, reliable, and just a tap away.
                        </p>

                        <a
                            href="https://glovoapp.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:bg-gray-900 shadow-xl"
                        >
                            Order on Glovo
                            <ExternalLink className="w-5 h-5" />
                        </a>
                    </div>

                    {/* Image */}
                    <div className="order-1 md:order-2 relative">
                        <div className="relative aspect-[4/5] md:aspect-square w-full max-w-md mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <div className="absolute inset-0 bg-black/20 rounded-[2rem] transform translate-x-4 translate-y-4" />
                            <div className="relative h-full w-full rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl">
                                <Image
                                    src="/images/glovo-announcement.jpg"
                                    alt="BelleFood is now on Glovo"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Glovo Logo Badge (Simulated) */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#FFC244] rounded-full border-4 border-white flex items-center justify-center shadow-lg animate-bounce-slow">
                                <span className="font-bold text-black text-xs text-center leading-tight">Glovo<br />Partner</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
