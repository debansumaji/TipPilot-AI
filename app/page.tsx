import Link from "next/link";
import { Check, ChevronRight, HelpCircle, Sparkles } from "lucide-react";
import { destinations, features, testimonials } from "@/data/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AISearchBar } from "@/components/search-pill";
import { DestinationCard } from "@/components/cards/destination-card";
import { SectionHeading } from "@/components/section-heading";

const plans = [
  { name: "Starter", price: "$0", items: ["AI search", "3 saved trips", "Basic itinerary"] },
  { name: "Explorer", price: "$12", items: ["Unlimited plans", "Budget tools", "Maps and chat"] },
  { name: "Team", price: "$29", items: ["Shared planning", "Admin analytics", "Priority support"] }
];

const faqs = [
  ["Is TripPilot AI live-connected?", "This frontend uses mock data today, with clean seams for real APIs later."],
  ["Can I plan on mobile?", "Yes. Every surface is mobile-first and includes compact navigation."],
  ["Does it support dark mode?", "Yes. The theme toggle works across the complete interface."]
];

export default function LandingPage() {
  return (
    <div className="min-h-screen premium-gradient">
      <SiteHeader />
      <main>
        <section className="page-shell grid min-h-[calc(100vh-4rem)] items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Badge>
              <Sparkles className="mr-1 h-3.5 w-3.5" />
              AI tourist assistant
            </Badge>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-balance sm:text-6xl">TripPilot AI</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Plan smarter trips with AI itineraries, discovery, maps, expenses, chat guidance, and polished trip management in one premium workspace.
            </p>
            <div className="mt-8">
              <AISearchBar />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Start planning <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="glass">
                <Link href="/explore">Explore destinations</Link>
              </Button>
            </div>
          </div>
          <GlassCard className="p-3">
            <div className="grid gap-3 sm:grid-cols-2">
              {destinations.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          </GlassCard>
        </section>

        <section id="features" className="page-shell py-16">
          <SectionHeading eyebrow="Foundation" title="Everything a tourist assistant needs, designed as reusable product systems." />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <GlassCard key={feature.title} className="p-5">
                  <Icon className="h-8 w-8 text-primary" />
                  <h3 className="mt-5 font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feature.body}</p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        <section id="destinations" className="page-shell py-16">
          <SectionHeading eyebrow="Popular" title="Popular destinations with realistic cards, ratings, actions, and costs." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </section>

        <section className="page-shell py-16">
          <SectionHeading eyebrow="Proof" title="Designed for travelers who want less friction and better decisions." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <GlassCard key={item.name} className="p-5">
                <p className="text-muted-foreground">“{item.quote}”</p>
                <p className="mt-5 font-semibold">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.role}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section id="pricing" className="page-shell py-16">
          <SectionHeading eyebrow="Pricing" title="Simple plans for solo travelers, planners, and teams." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <GlassCard key={plan.name} className="p-5">
                <h3 className="font-semibold">{plan.name}</h3>
                <p className="mt-4 text-3xl font-semibold">{plan.price}</p>
                <div className="mt-5 grid gap-3">
                  {plan.items.map((item) => (
                    <span key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> {item}
                    </span>
                  ))}
                </div>
                <Button className="mt-6 w-full" variant={plan.name === "Explorer" ? "default" : "outline"}>
                  Choose {plan.name}
                </Button>
              </GlassCard>
            ))}
          </div>
        </section>

        <section id="faq" className="page-shell py-16">
          <SectionHeading eyebrow="FAQ" title="Clear answers for the product shell." />
          <div className="mt-8 grid gap-3">
            {faqs.map(([question, answer]) => (
              <GlassCard key={question} className="p-5">
                <h3 className="flex items-center gap-2 font-semibold">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  {question}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{answer}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="page-shell py-16">
          <div className="rounded-lg bg-foreground p-8 text-background sm:p-10">
            <h2 className="text-3xl font-semibold text-balance">Ready to plan a smarter trip?</h2>
            <p className="mt-3 max-w-2xl text-background/75">Open the app dashboard, generate an itinerary, explore places, chat with AI, and manage mock trips end to end.</p>
            <Button asChild className="mt-6" variant="secondary">
              <Link href="/dashboard">Launch TripPilot AI</Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
