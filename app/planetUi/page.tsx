'use client'

import { useState } from "react"
import { Globe, Star } from "lucide-react"

import { ImageWithFallback } from "@/components/figma/image-with-fallback"
import { PlanetCard } from "@/components/planet-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { PlanetCategory } from "@/lib/data/planets"
import { planets } from "@/lib/data/planets"
import Image from "next/image"

type TabValue = "all" | PlanetCategory

const tabFilters: Array<{ value: TabValue; label: string }> = [
  { value: "all", label: "All Planets" },
  { value: "terrestrial", label: "Terrestrial" },
  { value: "gas-giant", label: "Gas Giants" }
]

const heroStats = [
  { label: "Total Planets", value: "8", icon: Star, accent: "text-yellow-400" },
  { label: "Known Moons", value: "287+", icon: Globe, accent: "text-blue-400" }
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabValue>("all")

  const getPlanetsForTab = (value: TabValue) =>
    value === "all" ? planets : planets.filter((planet) => planet.category === value)

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHN5c3RlbSUyMHNwYWNlfGVufDF8fHx8MTc2MzUyMzQwMnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Space background"
            className="h-full w-full object-cover opacity-30"
            fetchpriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/50 to-slate-950" />
        </div>

        <div className="relative container px-4 py-20 text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-blue-500/10 p-4 shadow-[0_0_50px_rgba(59,130,246,0.4)]">
              <Image
                src="/space_pointer.png"
                alt="Rocket"
                width={400}
                height={400}
                className="h-12 w-12"
              />
            </div>
          </div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-400">
            Cosmic Explorer
          </p>
          <h1 className="text-balance text-4xl font-semibold text-slate-100 md:text-5xl">
            Explore Our Solar System
          </h1>
          <p className="mt-4 text-lg text-slate-300 md:text-xl">
            Discover the eight planets orbiting our Sun—from the scorching surface of Mercury to
            the icy winds of Neptune. Each world tells a unique story in our cosmic neighborhood.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-8">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 rounded-full bg-slate-900/60 px-6 py-3 shadow-lg"
              >
                <stat.icon className={`h-5 w-5 ${stat.accent}`} aria-hidden="true" />
                <div className="text-left">
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-lg font-semibold text-slate-100">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container px-4 py-12">
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as TabValue)}
          className="w-full"
        >
          <TabsList className="mx-auto grid w-full max-w-md grid-cols-3 bg-slate-900 shadow-lg">
            {tabFilters.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabFilters.map((tab) => {
            const planetsForTab = getPlanetsForTab(tab.value)

            return (
              <TabsContent key={tab.value} value={tab.value} className="space-y-8">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {planetsForTab.map((planet) => (
                    <PlanetCard key={planet.id} {...planet} />
                  ))}
                </div>
              </TabsContent>
            )
          })}
        </Tabs>
      </section>

      <footer className="bg-gradient-to-t from-emerald-900/70 via-slate-950 to-slate-950/80">
        <div className="container flex flex-col items-center gap-8 px-4 py-12 text-center md:flex-row md:justify-between md:text-left">
          <div className="max-w-xl space-y-2">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-400">Launch Narrative</p>
            <h2 className="text-2xl font-semibold text-white">Soft Ware Command Center</h2>
            <p className="text-slate-400">
              Mission-ready UI crafted with shadcn components, celebrating every launch story in our
              solar system.
            </p>
          </div>

          <div className="rounded-[2rem] bg-black/70 px-6 py-4 shadow-[0_0_50px_rgba(16,185,129,0.35)]">
            <Image
              src="/softwareLogo.png"
              alt="Launch Narrative Soft Ware logo"
              width={420}
              height={180}
              className="h-auto w-72"
              priority
            />
          </div>
        </div>
      </footer>
    </div>
  )
}

