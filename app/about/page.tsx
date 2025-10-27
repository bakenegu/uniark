import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-foreground mb-6 text-balance">
            About Uniark
          </h1>

          <div className="space-y-8 bg-[#2a808d]/20 p-6 sm:p-8 rounded-2xl">
            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To provide the world with the purest, most sustainably sourced natural spring water from Ethiopia's
                pristine mountain springs, while supporting local communities and protecting our environment.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To become the leading provider of premium natural spring water globally, recognized for our commitment
                to quality, sustainability, and community development.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded in 2020, Uniark emerged from a passion for bringing Ethiopia's natural treasures to the world.
                We work directly with local communities to extract water responsibly, ensuring both quality and
                sustainability in every bottle.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Our Values</h2>
              <ul className="space-y-3">
                {["Sustainability", "Quality", "Community", "Innovation", "Transparency"].map((value) => (
                  <li key={value} className="flex items-center gap-3 text-lg text-muted-foreground">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
