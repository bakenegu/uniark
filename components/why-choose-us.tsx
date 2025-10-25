"use client"

import { CheckCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const benefits = [
  "Natural filtration through rock layers",
  "Sustainable extraction practices",
  "Regular quality testing and certification",
  "Fast and reliable delivery",
  "Eco-friendly packaging options",
  "Competitive pricing for bulk orders",
]

export default function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/water-extraction-facility-ethiopia.jpg"
                alt="Water extraction facility"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">Why Choose Uniark?</h2>
            <p className="text-lg text-text-secondary mb-8">
              We're committed to delivering the purest, most sustainably sourced water from Ethiopia's natural springs.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 group"
                  style={{
                    animation: isVisible ? `slideIn 0.6s ease-out ${index * 0.1}s both` : "none",
                  }}
                >
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="text-foreground text-lg">{benefit}</span>
                </div>
              ))}
            </div>

            <button className="mt-8 px-8 py-3 bg-primary text-white rounded-lg hover:bg-secondary transition-all duration-300 hover:shadow-lg font-medium">
              Learn More
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  )
}
