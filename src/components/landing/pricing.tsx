import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"
import Image from "next/image"

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            Simple, transparent
            <span className="text-primary"> pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Start with a 7-day free trial. No credit card required. No auto-charge after trial ends.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <Card className="p-8 relative border-primary shadow-xl shadow-primary/10">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
              Full Access
            </div>

            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">JustCook Premium</h3>
              <p className="text-muted-foreground text-sm mb-4">Better than the competition. Cheaper than a coffee.</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">$3</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </div>

            {/* Download Badges */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
              <a
                href={process.env.NEXT_PUBLIC_APP_STORE_URL || "https://apps.apple.com/"}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105 w-full sm:w-auto flex justify-center"
              >
                <Image
                  src="/badges/app-store.svg"
                  alt="Download on the App Store"
                  width={120}
                  height={40}
                  className="h-[40px] w-auto"
                />
              </a>
              <a
                href={process.env.NEXT_PUBLIC_PLAY_STORE_URL || "https://play.google.com/store"}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105 w-full sm:w-auto flex justify-center"
              >
                <Image
                  src="/badges/google-play.svg"
                  alt="Get it on Google Play"
                  width={135}
                  height={40}
                  className="h-[40px] w-auto"
                />
              </a>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  Import from cookbooks, Instagram, TikTok, any website
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">AI-cleaned recipes with no blog fluff</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">Advanced filtering and sorting</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  Smart cook mode with ingredient quantities per step
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">Meal planning and batch cooking tools</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">Smart grocery lists with auto-consolidation</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">Recipe scaling for any serving size</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">Unlimited AI recipe generation</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">Cloud sync across all devices</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">100% ad-free forever</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            7-day free trial. No credit card required. No auto-charge. Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
