'use client'

import { ImageWithFallback } from "@/components/figma/image-with-fallback"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Planet } from "@/lib/data/planets"

type PlanetCardProps = Planet

export function PlanetCard({
  name,
  type,
  image,
  diameter,
  distance,
  moons,
  dayLength,
  temperature,
  description,
  color,
  orbitPeriod,
  gravity,
  atmosphere,
  funFact,
  facts,
  travelTechnology,
  habitationTechnology
}: PlanetCardProps) {
  return (
    <Card className="overflow-hidden bg-slate-900/80 transition-all duration-300 hover:scale-[1.02]">
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback src={image} alt={name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
        <Badge className="absolute right-4 top-4 text-slate-950" style={{ backgroundColor: color }}>
          {type}
        </Badge>
      </div>

      <CardContent className="space-y-4 p-6">
        <div>
          <h3 className="mb-2 text-xl font-semibold text-slate-100">{name}</h3>
          <p className="text-sm text-slate-400">{description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 text-sm">
          <div>
            <p className="text-slate-500">Diameter</p>
            <p className="text-slate-200">{diameter}</p>
          </div>
          <div>
            <p className="text-slate-500">Distance from Sun</p>
            <p className="text-slate-200">{distance}</p>
          </div>
          <div>
            <p className="text-slate-500">Moons</p>
            <p className="text-slate-200">{moons}</p>
          </div>
          <div>
            <p className="text-slate-500">Day Length</p>
            <p className="text-slate-200">{dayLength}</p>
          </div>
          <div className="col-span-2">
            <p className="text-slate-500">Temperature</p>
            <p className="text-slate-200">{temperature}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 rounded-2xl bg-slate-950/60 p-4 text-sm sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Orbit</p>
            <p className="text-slate-100">{orbitPeriod}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Gravity</p>
            <p className="text-slate-100">{gravity}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Atmosphere</p>
            <p className="text-slate-100">{atmosphere}</p>
          </div>
        </div>

        <div className="grid gap-4 rounded-2xl bg-slate-900/70 p-4 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Travel Tech</p>
            <p className="mt-2 text-slate-200">{travelTechnology}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Habitat Tech</p>
            <p className="mt-2 text-slate-200">{habitationTechnology}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/60 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Mission Intel</p>
          <p className="mt-2 text-sm text-slate-200">{funFact}</p>
        </div>

        <div className="rounded-2xl bg-slate-950/40 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Briefing Facts</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-200">
            {facts.map((fact, index) => (
              <li key={`${name}-fact-${index}`}>{fact}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

