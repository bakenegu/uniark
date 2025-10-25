"use client"

import { Droplet, Beaker, Package, Truck } from "lucide-react"

const services = [
  {
    icon: Droplet,
    title: "Water Extraction",
    description: "Advanced extraction from natural springs using sustainable methods that preserve the environment.",
  },
  {
    icon: Beaker,
    title: "Quality Testing",
    description: "Rigorous testing procedures ensuring pH balance, mineral content, and purity standards.",
  },
  {
    icon: Package,
    title: "Bottling & Packaging",
    description: "State-of-the-art bottling facility with eco-friendly packaging options for all sizes.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Reliable distribution across Ethiopia with flexible scheduling and bulk order options.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Comprehensive water solutions from extraction to delivery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group p-8 bg-card rounded-2xl border border-border-color hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-primary/30"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-text-secondary leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
