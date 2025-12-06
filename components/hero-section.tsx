"use client"

import { useRef, useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"
import { FloatingPeppers } from "./floating-peppers"
import { WHATSAPP_ORDER_URL } from "@/lib/constants"

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const fullText = "Food is Ready"
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  // Typewriter animation effect
  useEffect(() => {
    let charIndex = 0
    let timeoutId: NodeJS.Timeout

    const typeNextChar = () => {
      if (charIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, charIndex))
        charIndex++
        timeoutId = setTimeout(typeNextChar, 100) // 100ms per character
      } else {
        setIsTyping(false)
        // Wait 5 seconds then restart
        timeoutId = setTimeout(() => {
          charIndex = 0
          setIsTyping(true)
          setDisplayedText("")
          typeNextChar()
        }, 5000)
      }
    }

    typeNextChar()

    return () => clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - 3) {
        video.currentTime = 0
      }
    }

    video.addEventListener("timeupdate", handleTimeUpdate)
    return () => video.removeEventListener("timeupdate", handleTimeUpdate)
  }, [])

  // Programmatically play video for mobile browsers
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const playVideo = async () => {
      try {
        await video.play()
      } catch (error) {
        // Autoplay was prevented, this is fine on mobile
        console.log("Autoplay prevented, user interaction may be required")
      }
    }

    // Try to play when the video can play
    video.addEventListener("canplay", playVideo)
    // Also try on page visibility change (when user returns to tab)
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        playVideo()
      }
    })

    return () => {
      video.removeEventListener("canplay", playVideo)
    }
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20 bg-gray-900"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        // @ts-ignore - webkit attributes for iOS
        webkit-playsinline="true"
        x-webkit-airplay="allow"
        className="absolute inset-0 w-full h-full object-cover"
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/VID-20251206-WA0002-BI7c1PTkwEpFNI1CVDeO20hpKqMwGT.mp4"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />

      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,180,50,0.15)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(200,50,30,0.15)_0%,transparent_50%)]" />

      <FloatingPeppers />

      {/* Steam Effects */}
      <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-white/20 rounded-full blur-sm animate-steam" />
      <div
        className="absolute top-1/3 left-1/3 w-3 h-3 bg-white/15 rounded-full blur-sm animate-steam"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/3 right-1/3 w-5 h-5 bg-white/20 rounded-full blur-sm animate-steam"
        style={{ animationDelay: "0.5s" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center">
        <p className="text-accent font-medium mb-2 md:mb-4 tracking-wider text-sm md:text-base">
          DELICIOUS FOOD ALWAYS - 24/7 DELIVERY
        </p>
        <h1 className="font-sans text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight text-balance min-h-[1.2em]">
          {displayedText}
          <span className={`inline-block w-1 md:w-2 h-[0.9em] bg-accent ml-1 ${isTyping ? 'animate-pulse' : 'opacity-0'}`} />
        </h1>
        <p className="text-white/90 text-lg md:text-xl mt-4 md:mt-6 max-w-md mx-auto">
          Experience authentic Nigerian cuisine, freshly prepared and delivered hot to your doorstep.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-6 md:mt-8 justify-center">
          <a
            href={WHATSAPP_ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-xl shadow-primary/40 animate-pulse-glow"
          >
            Order Now
          </a>
          <a
            href="#menu"
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all border border-white/30"
          >
            View Menu
          </a>
        </div>

        {/* Quote Badge */}
        <div className="mt-8 md:mt-12 inline-block">
          <div className="bg-white/20 backdrop-blur-md rounded-2xl px-5 py-3 md:px-6 md:py-4 border border-white/30 transform rotate-2 hover:rotate-0 transition-transform">
            <p className="text-white italic text-sm md:text-base">
              &ldquo;Eat with BelleFood so that your skin will be full.&rdquo;
            </p>
            <p className="text-accent font-semibold text-xs md:text-sm mt-1">— Smart BM</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </a>
    </section>
  )
}
