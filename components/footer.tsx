import Image from "next/image"
import { Instagram, Phone, MapPin } from "lucide-react"

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 relative overflow-hidden">
      {/* Subtle Pattern Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fillRule="evenodd"%3E%3Cg fill="%23ffffff" fillOpacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-primary shadow-md">
                <Image
                  src="/logo.jpg"
                  alt="BelleFood Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-serif text-xl md:text-2xl font-bold text-white">
                Belle<span className="text-primary">Food</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm md:text-base mb-4 md:mb-6 max-w-xs">
              Delicious food always. Experience authentic Nigerian cuisine delivered fresh and hot to your doorstep.
            </p>
            <p className="text-accent font-medium italic text-xs md:text-sm">&ldquo;...the taste is delicious&rdquo;</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 md:mb-6 text-sm md:text-base">Quick Links</h4>
            <ul className="space-y-2 md:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4 md:mb-6 text-sm md:text-base">Contact</h4>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-center gap-3 text-gray-400 text-sm md:text-base">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                +234 9137421838
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm md:text-base">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                Jihua Street Ikota, by Miskay Boutique
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-semibold text-white mb-4 md:mb-6 text-sm md:text-base">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/bellefood01"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-primary transition-colors group"
              >
                <Instagram className="w-5 h-5 md:w-6 md:h-6 text-gray-400 group-hover:text-white" />
              </a>
            </div>
            <p className="text-gray-500 mt-4 text-sm">@bellefood01</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 md:mt-12 pt-6 md:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs md:text-sm text-center sm:text-left">
            © 2025 BelleFood. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs md:text-sm">Made with ❤️ in Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  )
}
