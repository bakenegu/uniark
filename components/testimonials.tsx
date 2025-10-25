"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  rating: number
  image: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Abebe Tekle",
    role: "Operations Manager",
    company: "Ethiopian Beverage Co.",
    content:
      "Uniark's water quality is exceptional. The purity and consistency have exceeded our expectations. Their commitment to sustainability aligns perfectly with our values.",
    rating: 5,
    image: "/professional-man-ethiopian.jpg",
  },
  {
    id: 2,
    name: "Marta Assefa",
    role: "CEO",
    company: "Addis Health Solutions",
    content:
      "We've been partnering with Uniark for three years. Their reliability and customer service are outstanding. The natural spring water is perfect for our health products.",
    rating: 5,
    image: "/professional-woman-ethiopian.jpg",
  },
  {
    id: 3,
    name: "Dawit Hailu",
    role: "Procurement Director",
    company: "East Africa Logistics",
    content:
      "The distribution network is efficient and the water arrives in perfect condition. Uniark has become our trusted supplier for all our water needs.",
    rating: 5,
    image: "/professional-man-business.jpg",
  },
  {
    id: 4,
    name: "Selam Worku",
    role: "Sustainability Officer",
    company: "Green Africa Initiative",
    content:
      "Uniark's commitment to environmental responsibility is genuine. They're not just extracting water; they're protecting our natural resources for future generations.",
    rating: 5,
    image: "/professional-woman-sustainability.jpg",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlay(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlay(false)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by leading companies across Ethiopia and beyond for pure, natural water
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-primary/10">
            {/* Star Rating */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                <Star key={i} size={20} className="fill-primary text-primary" />
              ))}
            </div>

            {/* Testimonial Content */}
            <p className="text-lg text-foreground mb-8 leading-relaxed italic">"{currentTestimonial.content}"</p>

            {/* Author Info */}
            <div className="flex items-center gap-4">
              <img
                src={currentTestimonial.image || "/placeholder.svg"}
                alt={currentTestimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
              />
              <div>
                <h3 className="font-semibold text-foreground text-lg">{currentTestimonial.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {currentTestimonial.role} at {currentTestimonial.company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={goToPrevious}
              className="p-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={goToNext}
              className="p-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index)
                  setIsAutoPlay(false)
                }}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-primary w-8" : "bg-primary/30 w-2 hover:bg-primary/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
