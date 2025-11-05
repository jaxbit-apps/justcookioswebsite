import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function CTA() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent p-12 md:p-16 border border-primary/20">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(76,166,38,0.1),transparent)] rounded-3xl" />

            <div className="relative">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
                Ready to organize your
                <span className="text-primary"> recipes?</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
                Start your 7-day free trial today. No credit card required. No auto-charge after trial. Better features
                for just $3/month.
              </p>

              {/* Download Badges */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <a
                  href={process.env.NEXT_PUBLIC_APP_STORE_URL || "https://apps.apple.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-105"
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
                  className="transition-transform hover:scale-105"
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

              <p className="text-sm text-muted-foreground">
                7-day free trial • No credit card required • Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
