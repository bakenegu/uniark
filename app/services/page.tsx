import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function ServicesPage() {
  const services = [
    {
      title: "Bottled Water",
      description: "Premium natural spring water in various sizes for personal and commercial use",
      icon: "🚰",
    },
    {
      title: "Bulk Supply",
      description: "Large-scale water supply solutions for businesses and industrial applications",
      icon: "🏭",
    },
    {
      title: "Water Purification",
      description: "Advanced filtration and purification services for optimal water quality",
      icon: "💧",
    },
    {
      title: "Delivery Service",
      description: "Fast and reliable delivery to your doorstep with flexible scheduling",
      icon: "🚚",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-foreground mb-6 text-balance">
            Our Services
          </h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
            Discover our comprehensive range of water solutions designed to meet your needs
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-border"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
