import { Card } from "@/components/ui/card"
import { Camera, Sparkles, SlidersHorizontal, ChefHat, Calendar, ShoppingCart, Activity } from "lucide-react"

const features = [
  {
    icon: Camera,
    title: "Import from Anywhere",
    description:
      "Cookbook photos, Instagram, TikTok, pasted text, any website, or AI generation. More import options than any competitor—your recipes, your way.",
  },
  {
    icon: Sparkles,
    title: "AI-Cleaned Recipes",
    description:
      "No more scrolling through life stories. AI removes blog fluff and formats recipes perfectly. Just ingredients, steps, and cook times.",
  },
  {
    icon: Activity,
    title: "Automatic Calorie Tracking",
    description:
      "Every recipe automatically computes calories and macros based on ingredients. See your total nutrition breakdown in your meal plan—no manual entry required.",
  },
  {
    icon: SlidersHorizontal,
    title: "Advanced Filtering & Sorting",
    description:
      "Find recipes instantly with powerful filters by ingredients, cook time, cuisine, dietary needs, and more. Better UI than the competition.",
  },
  {
    icon: ChefHat,
    title: "Smart Cook Mode",
    description:
      "See ingredient quantities during each step—no more scrolling back and forth. Cook with confidence knowing exactly what you need when you need it.",
  },
  {
    icon: Calendar,
    title: "Meal Planning & Prep",
    description:
      "Plan your week with drag-and-drop meal planning. Scale recipes for batch cooking, track leftovers, and prep like a pro.",
  },
  {
    icon: ShoppingCart,
    title: "Smart Grocery Lists",
    description:
      'Auto-generate consolidated grocery lists from your meal plans. Intelligently combines ingredients: "2 tbsp + 1/4 cup butter = 6 tbsp butter."',
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            Better features.
            <span className="text-primary"> Better price.</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Everything you need to organize recipes, plan meals, and cook smarter—for less than a coffee
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 lg:p-8 bg-card hover:bg-card/80 transition-all duration-300 hover:scale-105 border-border"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
