import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Meal Prep Enthusiast",
    content:
      "JustCook completely transformed my Sunday meal prep routine. The grocery list consolidation alone saves me 30 minutes every week!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Busy Parent",
    content:
      "Finally, a recipe app that actually understands meal planning. No ads, no clutter, just the tools I need to feed my family.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Home Cook",
    content:
      "The AI import is incredible. I can save recipes from Instagram in seconds. My entire cookbook is now organized and searchable.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            Loved by home cooks
            <span className="text-primary"> everywhere</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Join thousands of organized cooks who've transformed their meal planning
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 lg:p-8 bg-card border-border">
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>

              {/* Author */}
              <div>
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
