import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Cleaned Recipes • No Blog Fluff</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance animate-fade-in-up">
            Import recipes from anywhere.
            <br />
            <span className="text-primary">Cook with confidence.</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty animate-fade-in-up animation-delay-100">
            Import from cookbooks, Instagram, TikTok, or any website. AI removes the fluff and gives you clean recipes
            with automatic calorie tracking, smart cook mode, and meal planning—all for just $3/month.
          </p>

          {/* Platform Availability */}
          <p className="text-sm text-muted-foreground mb-6 animate-fade-in-up animation-delay-200">
            Available for iOS and Android
          </p>

          {/* Download Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-fade-in-up animation-delay-300">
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

          {/* Watch Demo Button */}
          <div className="mb-16 animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full text-base px-8 h-12"
              asChild
            >
              <a href={process.env.NEXT_PUBLIC_DEMO_VIDEO_URL || "#demo"}>
                Watch Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up animation-delay-300">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>100% ad-free</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-16 relative animate-fade-in-up animation-delay-400">
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl">
              <Image
                src="/modern-dark-mobile-app-interface-showing-recipe-ca.jpg"
                alt="JustCook App Interface"
                width={1200}
                height={800}
                className="w-full h-auto"
                priority
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse animation-delay-500" />
          </div>
        </div>
      </div>
    </section>
  )
}
