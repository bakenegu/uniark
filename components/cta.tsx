"use client"

import Link from "next/link"

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 text-balance">
          Ready for Pure, Natural Water?
        </h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied customers enjoying fresh, sustainably sourced water delivered to their homes and
          businesses.
        </p>

        <Link
          href="/contact"
          className="inline-block px-8 py-4 bg-white text-primary rounded-lg hover:bg-background transition-all duration-300 hover:shadow-xl hover:scale-105 font-heading font-bold text-lg"
        >
          Get Started Today
        </Link>

        {/* Floating Bubbles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/10 backdrop-blur-sm"
              style={{
                width: `${100 + i * 50}px`,
                height: `${100 + i * 50}px`,
                left: `${10 + i * 30}%`,
                top: `${20 + i * 20}%`,
                animation: `float ${4 + i}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
      `}</style>
    </section>
  )
}
