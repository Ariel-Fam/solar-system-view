export type PlanetCategory = "terrestrial" | "gas-giant"

export type Planet = {
  id: string
  name: string
  type: string
  image: string
  diameter: string
  distance: string
  moons: number
  dayLength: string
  temperature: string
  description: string
  color: string
  category: PlanetCategory
  orbitPeriod: string
  gravity: string
  atmosphere: string
  funFact: string
  facts: string[]
  travelTechnology: string
  habitationTechnology: string
}

export const planets: Planet[] = [
  {
    id: "1",
    name: "Mercury",
    type: "Terrestrial",
    image:
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXJjdXJ5JTIwcGxhbmV0fGVufDF8fHx8MTc2MzUwMDM0M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    diameter: "4,879 km",
    distance: "57.9 million km",
    moons: 0,
    dayLength: "58.6 Earth days",
    temperature: "-173°C to 427°C",
    description:
      "The smallest planet and closest to the Sun, with extreme temperature variations.",
    color: "#8B7355",
    category: "terrestrial",
    orbitPeriod: "88 Earth days",
    gravity: "3.7 m/s²",
    atmosphere: "Ultra-thin exosphere of oxygen, sodium, hydrogen, helium",
    funFact: "Mercury experiences a dramatic 600°C swing between daylight and darkness.",
    facts: [
      "Average distance from the Sun: 57.9 million km",
      "Has no moons or rings",
      "Solar day (sunrise to sunrise) lasts 176 Earth days",
      "Surface is heavily cratered like our Moon",
      "Magnetic field is about 1% the strength of Earth's",
      "Water ice hides in permanently shadowed polar craters",
      "Second-densest planet after Earth"
    ],
    travelTechnology: "Nuclear-electric transfer stage with adaptive heat shielding to survive perihelion maneuvers.",
    habitationTechnology: "Buried lava-tube habitats using regolith shielding, autonomous sunshades, and aggressive heat rejection."
  },
  {
    id: "2",
    name: "Venus",
    type: "Terrestrial",
    image:
      "https://images.unsplash.com/photo-1632395627732-005012dbc286?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZW51cyUyMHBsYW5ldHxlbnwxfHx8fDE3NjM1MDAzNDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    diameter: "12,104 km",
    distance: "108.2 million km",
    moons: 0,
    dayLength: "243 Earth days",
    temperature: "462°C average",
    description:
      "The hottest planet with a thick toxic atmosphere and retrograde rotation.",
    color: "#FDB813",
    category: "terrestrial",
    orbitPeriod: "225 Earth days",
    gravity: "8.87 m/s²",
    atmosphere: "96% carbon dioxide with sulfuric-acid clouds",
    funFact: "Venus spins backwards, so the Sun rises in the west and sets in the east.",
    facts: [
      "Surface pressure is 92 times that of Earth",
      "Average surface temperature is 462°C",
      "Rotates retrograde, completing a day in 243 Earth days",
      "Thick clouds reflect 70% of incoming sunlight",
      "Has more volcanoes than any other planet",
      "No moons or rings",
      "Explored by Soviet Venera landers in the 1970s"
    ],
    travelTechnology: "High-temperature entry capsules delivering autonomous aerostat factories and acid-resistant skimmers.",
    habitationTechnology: "Cloud-city habitats floating near 50 km with sulfuric-acid-proof envelopes and closed-loop life support."
  },
  {
    id: "3",
    name: "Earth",
    type: "Terrestrial",
    image:
      "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMHNwYWNlfGVufDF8fHx8MTc2MzUyMzQwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    diameter: "12,742 km",
    distance: "149.6 million km",
    moons: 1,
    dayLength: "24 hours",
    temperature: "-88°C to 58°C",
    description:
      "Our home planet, the only known world with life and liquid water on its surface.",
    color: "#4A90E2",
    category: "terrestrial",
    orbitPeriod: "365.25 Earth days",
    gravity: "9.81 m/s²",
    atmosphere: "78% nitrogen, 21% oxygen, traces of argon and CO₂",
    funFact: "Earth is the only world known to host plate tectonics actively recycling its crust.",
    facts: [
      "Axial tilt of 23.5° drives our seasons",
      "71% of the surface is covered by water",
      "Only known planet with life",
      "Single natural satellite: the Moon",
      "Global magnetic field shields us from solar wind",
      "Atmosphere extends roughly 10,000 km into space",
      "Age is approximately 4.54 billion years"
    ],
    travelTechnology: "Reusable heavy-lift launchers with precision orbital transfer vehicles for routine Earth access.",
    habitationTechnology: "Mature planetary infrastructure featuring biodomes, ocean habitats, and renewable energy grids."
  },
  {
    id: "4",
    name: "Mars",
    type: "Terrestrial",
    image:
      "https://images.unsplash.com/photo-1630694093867-4b947d812bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0fGVufDF8fHx8MTc2MzQ4MDUyNXww&ixlib=rb-4.1.0&q=80&w=1080",
    diameter: "6,779 km",
    distance: "227.9 million km",
    moons: 2,
    dayLength: "24.6 hours",
    temperature: "-87°C to -5°C",
    description:
      "The Red Planet with polar ice caps and the largest volcano in the solar system.",
    color: "#CD5C5C",
    category: "terrestrial",
    orbitPeriod: "687 Earth days",
    gravity: "3.71 m/s²",
    atmosphere: "Thin blanket of carbon dioxide, nitrogen, argon and pervasive dust",
    funFact: "Olympus Mons on Mars towers three times higher than Mount Everest.",
    facts: [
      "Two small moons: Phobos and Deimos",
      "Axial tilt similar to Earth's at 25°",
      "Home to Valles Marineris, a canyon 4,000 km long",
      "Seasonal dust storms can engulf the entire planet",
      "Evidence of ancient river valleys and lake beds",
      "Average surface temperature is -63°C",
      "Polar caps are made of water ice and dry ice"
    ],
    travelTechnology: "Nuclear-thermal propulsion paired with aerocapture heat shields to land heavy payloads safely.",
    habitationTechnology: "Pressurized regolith domes with in-situ resource utilization for water ice mining, fuel production, and breathable air."
  },
  {
    id: "5",
    name: "Jupiter",
    type: "Gas Giant",
    image:
      "https://images.unsplash.com/photo-1630839437035-dac17da580d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdXBpdGVyJTIwcGxhbmV0fGVufDF8fHx8MTc2MzQyNzg4NXww&ixlib=rb-4.1.0&q=80&w=1080",
    diameter: "139,820 km",
    distance: "778.5 million km",
    moons: 95,
    dayLength: "9.9 hours",
    temperature: "-108°C average",
    description:
      "The largest planet with a massive storm (Great Red Spot) and a strong magnetic field.",
    color: "#DAA520",
    category: "gas-giant",
    orbitPeriod: "11.9 Earth years",
    gravity: "24.79 m/s²",
    atmosphere: "Hydrogen and helium with ammonia and water cloud bands",
    funFact: "Jupiter’s Great Red Spot has raged for at least 350 years and could swallow Earth whole.",
    facts: [
      "Fast rotation creates strong equatorial bulge",
      "Has at least 95 confirmed moons, including Europa and Ganymede",
      "Possesses a faint ring system of dust",
      "Magnetosphere stretches millions of kilometers",
      "Radiates more heat than it receives from the Sun",
      "Core pressure exceeds 70 megabars",
      "Named after the king of the Roman gods"
    ],
    travelTechnology: "Radiation-hardened cryogenic stages leveraging multiple gravity assists for Jovian orbit insertion.",
    habitationTechnology: "Magnetically shielded orbital habitats and floating probes stationed above the upper cloud decks."
  },
  {
    id: "6",
    name: "Saturn",
    type: "Gas Giant",
    image:
      "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXR1cm4lMjBwbGFuZXR8ZW58MXx8fHwxNzYzNTIzNDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    diameter: "116,460 km",
    distance: "1.4 billion km",
    moons: 146,
    dayLength: "10.7 hours",
    temperature: "-138°C average",
    description:
      "Famous for its spectacular ring system made of ice and rock particles.",
    color: "#F4A460",
    category: "gas-giant",
    orbitPeriod: "29.5 Earth years",
    gravity: "10.44 m/s²",
    atmosphere: "Hydrogen and helium with hints of methane, ammonia, water vapor",
    funFact: "Saturn’s rings are likely younger than dinosaurs—perhaps only 100 million years old.",
    facts: [
      "Least dense planet—it would float in water",
      "Has at least 146 moons, led by Titan and Enceladus",
      "Rings span up to 175,000 miles but are only 30 feet thick",
      "Hexagon-shaped jet stream swirls around the north pole",
      "Year lasts nearly 30 Earth years",
      "Rotates once every 10.7 hours",
      "Storms can encircle the entire planet"
    ],
    travelTechnology: "Deep-space ion propulsion with ring-plane crossing shields for safe Saturnian approach.",
    habitationTechnology: "Titan-focused bases using cryogenic-rated materials, methane-to-oxygen refineries, and fusion-backed power."
  },
  {
    id: "7",
    name: "Uranus",
    type: "Ice Giant",
    image:
      "https://images.unsplash.com/photo-1614732484003-ef9881555dc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmFudXMlMjBwbGFuZXR8ZW58MXx8fHwxNzYzNTIzNDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    diameter: "50,724 km",
    distance: "2.9 billion km",
    moons: 27,
    dayLength: "17.2 hours",
    temperature: "-197°C average",
    description:
      "An ice giant that rotates on its side with a tilted axis of 98 degrees.",
    color: "#4FD1C5",
    category: "gas-giant",
    orbitPeriod: "84 Earth years",
    gravity: "8.69 m/s²",
    atmosphere: "Hydrogen, helium, methane giving the planet its cyan hue",
    funFact: "Uranus spins on its side—its poles almost point directly at the Sun during summer.",
    facts: [
      "Axial tilt is 98°, causing 21-year-long seasons",
      "Discovered by William Herschel in 1781",
      "Has 13 faint rings",
      "Average temperature is -197°C",
      "27 known moons named after Shakespeare and Pope characters",
      "Completes a rotation every 17.2 hours",
      "Interior may contain an ocean of superionic water"
    ],
    travelTechnology: "Solar-augmented fission electric propulsion capable of multi-decade cruises and autonomous navigation.",
    habitationTechnology: "Autonomous cloud platforms with superconducting heaters and radiation shelters to withstand -200°C winds."
  },
  {
    id: "8",
    name: "Neptune",
    type: "Ice Giant",
    image:
      "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXB0dW5lJTIwcGxhbmV0fGVufDF8fHx8MTc2MzQ0MzY1NXww&ixlib=rb-4.1.0&q=80&w=1080",
    diameter: "49,244 km",
    distance: "4.5 billion km",
    moons: 16,
    dayLength: "16.1 hours",
    temperature: "-201°C average",
    description:
      "The windiest planet with supersonic winds and a deep blue color from methane.",
    color: "#4169E1",
    category: "gas-giant",
    orbitPeriod: "164.8 Earth years",
    gravity: "11.15 m/s²",
    atmosphere: "Hydrogen, helium, methane with high-altitude icy clouds",
    funFact: "Neptune’s jet streams drive supersonic winds faster than 2,000 km/h.",
    facts: [
      "Discovered in 1846 via mathematical prediction",
      "Has at least 16 moons; Triton orbits retrograde",
      "Great Dark Spot storms appear and disappear over years",
      "Completes a rotation in 16 hours",
      "Emits 2.6 times more heat than it receives",
      "Average temperature is -201°C",
      "Faint ring arcs encircle the planet"
    ],
    travelTechnology: "Beamed-power light sails or fusion-boosted ion drives to cover 4.5 billion kilometers.",
    habitationTechnology: "Pressurized aerial labs paired with Triton outposts that tap geothermal plumes for energy."
  }
]

