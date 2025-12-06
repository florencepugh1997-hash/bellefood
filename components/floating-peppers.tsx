export function FloatingPeppers() {
  return (
    <>
      {/* Floating Pepper Elements */}
      <div className="absolute top-20 left-10 text-4xl animate-float opacity-60">🌶️</div>
      <div className="absolute top-40 right-16 text-3xl animate-float-delay opacity-50">🌶️</div>
      <div className="absolute bottom-32 left-20 text-2xl animate-float opacity-40" style={{ animationDelay: "3s" }}>
        🌶️
      </div>
      <div className="absolute bottom-40 right-24 text-3xl animate-float-delay opacity-50">🌶️</div>
      <div className="absolute top-1/2 left-8 text-2xl animate-float opacity-30" style={{ animationDelay: "1.5s" }}>
        🌶️
      </div>
      <div className="absolute top-1/3 right-8 text-xl animate-float opacity-40" style={{ animationDelay: "4s" }}>
        🌶️
      </div>
    </>
  )
}
