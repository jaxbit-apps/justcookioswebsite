import Image from "next/image"

const steps = [
  {
    number: "01",
    title: "Import from Anywhere",
    description:
      "Snap a cookbook photo, paste from Instagram, share from TikTok, or paste any URL. AI cleans and formats everything perfectly.",
    image: "/smartphone-showing-recipe-import-from-instagram-po.jpg",
  },
  {
    number: "02",
    title: "Organize & Plan",
    description:
      "Use advanced filters to find recipes instantly. Plan your week with drag-and-drop meal planning and batch cooking tools.",
    image: "/meal-planning-calendar-interface-with-drag-and-dro.jpg",
  },
  {
    number: "03",
    title: "Cook with Confidence",
    description:
      "Smart cook mode shows ingredient quantities during each step. Generate grocery lists in one tap. Scale recipes for any serving size.",
    image: "/smart-grocery-list-on-mobile-with-consolidated-ing.jpg",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            From scattered recipes to
            <span className="text-primary"> organized cooking</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Stop screenshotting recipes and losing them forever. Start cooking with confidence.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-20 md:space-y-32">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-8 lg:gap-16`}
            >
              {/* Content */}
              <div className="flex-1 space-y-4">
                <div className="text-6xl md:text-7xl font-bold text-primary/20">{step.number}</div>
                <h3 className="text-2xl sm:text-3xl font-bold">{step.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {/* Image */}
              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl">
                  <Image
                    src={step.image || "/placeholder.svg"}
                    alt={step.title}
                    width={600}
                    height={400}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
