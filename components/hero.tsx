"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/mining-pit-water.jpeg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translateY(${typeof window !== "undefined" ? window.scrollY * 0.5 : 0}px)`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Pure Water from Ethiopia's Natural Springs
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto text-balance">
            Sustainably extracted, naturally filtered, delivered fresh to your doorstep
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/services"
              className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-secondary transition-all duration-300 hover:shadow-lg hover:scale-105 font-medium inline-block"
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 bg-white/20 text-white border border-white rounded-lg hover:bg-white/30 transition-all duration-300 font-medium backdrop-blur-sm inline-block"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Floating Water Droplets Animation */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full opacity-60 animate-pulse"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + Math.sin(i) * 20}%`,
                animation: `float ${3 + i}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white" />
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  )
}
