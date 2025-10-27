"use client"

import { useEffect, useRef, useState } from "react"

interface StatItem {
  value: string
  label: string
  suffix?: string
}

const stats: StatItem[] = [
  { value: "2.5", label: "Million Liters", suffix: "Extracted Monthly" },
  { value: "15", label: "Years", suffix: "of Experience" },
  { value: "50K+", label: "Happy", suffix: "Customers" },
  { value: "99.9", label: "Purity", suffix: "Percentage" },
]

function Counter({ target, suffix }: { target: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (ref.current) observer.unobserve(ref.current)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const numericTarget = Number.parseFloat(target.replace(/[^0-9.]/g, ""))
    const duration = 2000
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = Math.min(now - start, duration)
      const progress = elapsed / duration
      const value = numericTarget * progress
      setCount(value >= numericTarget ? numericTarget : value)
      if (elapsed < duration) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isVisible, target])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl font-heading font-bold text-primary mb-2">
        {count.toFixed(target.includes(".") ? 1 : 0)}
        {suffix ? "%" : ""}
      </div>
      <p className="text-text-secondary">{target.split(" ").slice(1).join(" ")}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Counter target={stat.value} suffix={stat.suffix} />
              <p className="text-sm text-text-secondary mt-4">{stat.suffix}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
