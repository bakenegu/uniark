"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [parallax, setParallax] = useState(0)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    let raf: number | null = null
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        setParallax(typeof window !== "undefined" ? window.scrollY * 0.5 : 0)
        raf = null
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/uniark-herosection.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translateY(${parallax}px)`,
          willChange: "transform",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute w-40 h-40 rounded-full border-2 border-white/30 top-20 left-10 rotate-slow" />
        <div className="absolute w-24 h-24 rounded-full border-2 border-primary/40 bottom-24 right-16 rotate-slower" />
      </div>

      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 w-2 h-2 rounded-full bg-white/70 blur-[1px] raindrop"
            style={{
              left: `${(i * 8 + (i % 3) * 3) % 100}%`,
              animationDelay: `${(i % 6) * 0.8}s`,
              animationDuration: `${4 + (i % 5)}s`,
            }}
          />
        ))}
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
        @keyframes rotate360 {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .rotate-slow { animation: rotate360 20s linear infinite; }
        .rotate-slower { animation: rotate360 35s linear infinite; }
        @keyframes raindrop {
          0% { transform: translateY(-10%); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(110%); opacity: 0; }
        }
        .raindrop { animation-name: raindrop; animation-timing-function: linear; animation-iteration-count: infinite; }
      `}</style>
    </section>
  )
}
