export function BelleFoodLogo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shopping bag */}
      <rect x="20" y="30" width="60" height="55" rx="8" fill="white" />
      <path
        d="M35 30V25C35 16.716 41.716 10 50 10C58.284 10 65 16.716 65 25V30"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Fork */}
      <path
        d="M38 45V70M38 45L35 50M38 45L41 50M38 55V45"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className="text-primary"
      />
      {/* Spoon */}
      <ellipse cx="62" cy="50" rx="6" ry="8" className="fill-primary" />
      <path d="M62 58V70" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-primary" />
    </svg>
  )
}
