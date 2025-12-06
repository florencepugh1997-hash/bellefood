"use client"

import { useRef, useEffect } from "react"

export function MediaSection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Programmatically play video for mobile browsers
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const playVideo = async () => {
      try {
        await video.play()
      } catch (error) {
        console.log("Video autoplay failed:", error)
      }
    }

    video.addEventListener("canplay", playVideo)
    playVideo()

    return () => {
      video.removeEventListener("canplay", playVideo)
    }
  }, [])

  return (
    <section className="py-16 md:py-24 bg-[oklch(0.97_0.01_80)] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-primary font-semibold tracking-wider mb-2 text-sm md:text-base">EXPERIENCE</p>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-balance">
            Taste the <span className="text-primary">Experience</span>
          </h2>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video rounded-2xl md:rounded-3xl overflow-hidden border-4 border-primary/20 shadow-2xl">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            src="/videos/bll.mp4"
          />

          {/* Decorative Frame */}
          <div className="absolute -inset-1 border border-dashed border-primary/30 rounded-2xl md:rounded-3xl pointer-events-none" />
        </div>

        {/* Caption */}
        <p className="text-center text-gray-500 mt-6 md:mt-8 max-w-2xl mx-auto text-sm md:text-base">
          Watch our chefs in action as they prepare your favorite dishes with love and expertise. From kitchen to table
          — always fresh, always delicious.
        </p>
      </div>
    </section>
  )
}

