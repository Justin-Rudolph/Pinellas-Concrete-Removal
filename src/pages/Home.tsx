import { useState, type CSSProperties } from "react";
import { services, site } from "@/lib/site";

// Break-out slab, drawn in a 100x125 box and stretched over the photo. The pieces share
// corners so they tile the photo exactly; the cracks run along their edges from the impact point.
const slabPieces = [
  { points: "0,0 55,0 51,22 42,47.5 20,55 0,68.75", order: 2, dx: -8, turn: -10 },
  { points: "55,0 100,0 100,37.5 80,52 64,72.5 55,58 42,47.5 51,22", order: 1, dx: 6, turn: 7 },
  { points: "100,37.5 100,97.5 83,88 64,72.5 80,52", order: 4, dx: 10, turn: 14 },
  { points: "100,97.5 100,125 48,125 36,108 30,90 46,78 64,72.5 83,88", order: 3, dx: 4, turn: -6 },
  { points: "0,68.75 20,55 42,47.5 55,58 64,72.5 46,78 30,90 16,82", order: 0, dx: -2, turn: 4 },
  { points: "0,68.75 16,82 30,90 36,108 48,125 0,125", order: 5, dx: -10, turn: -12 },
];
const cracks = [
  "M42 47.5 L51 22 L55 0",
  "M42 47.5 L20 55 L0 68.75",
  "M42 47.5 L55 58 L64 72.5",
  "M64 72.5 L80 52 L100 37.5",
  "M64 72.5 L83 88 L100 97.5",
  "M64 72.5 L46 78 L30 90",
  "M30 90 L36 108 L48 125",
  "M30 90 L16 82 L0 68.75",
];

export default function Home() {
  const [mapLoaded, setMapLoaded] = useState(false);
  return (
    <>
      <title>Concrete Removal & Demolition in Pinellas County, FL | Pinellas Concrete Removal</title>
      <meta
        name="description"
        content="Driveway, patio, slab and pool removal, demolition and excavation across Pinellas County and Tampa Bay. Family owned. Call 727-200-1486 for a free estimate."
      />

      {/* Hero: lettered like the door of a work truck */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pt-6 pb-16 md:gap-10 md:grid-cols-[1.1fr_1fr] md:items-center md:pt-12 md:pb-14">
        <div>
          <h1 className="font-display text-[clamp(3.6rem,18vw,6rem)] md:text-[clamp(3.6rem,min(11vw,17svh),8.25rem)] font-black leading-[0.82] uppercase tracking-tight">
            Pinellas
            <br />
            Concrete
            <br />
            Removal
          </h1>
          <p className="mt-5 max-w-md text-lg md:mt-7">
            Concrete demolition, removal and excavation across Pinellas County and the Tampa Bay area.
          </p>
        </div>

        <div className="relative overflow-hidden rounded">
          <img
            src="/images/equipment-trailer.jpg"
            alt="Skid steer and Case mini excavator loaded on a trailer next to a finished driveway tear-out"
            className="aspect-[3/2] w-full object-cover object-[60%_center] md:aspect-square"
            fetchPriority="high"
          />
          {/* Break-out: a slab covers the photo, cracks, and its pieces drop away */}
          <svg className="breakout" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden>
            <defs>
              <filter id="grain" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="1.8" numOctaves="2" seed="7" />
                <feColorMatrix values="0 0 0 0 0.12  0 0 0 0 0.13  0 0 0 0 0.14  0 0 0 -2.2 1.25" />
              </filter>
              <pattern id="concrete" patternUnits="userSpaceOnUse" width="100" height="125">
                <rect width="100" height="125" fill="#c7c5be" />
                <rect width="100" height="125" filter="url(#grain)" opacity="0.5" />
              </pattern>
            </defs>
            {slabPieces.map((p) => (
              <polygon
                key={p.points}
                points={p.points}
                fill="url(#concrete)"
                className="slab-piece"
                style={{ "--order": p.order, "--dx": p.dx, "--turn": p.turn } as CSSProperties}
              />
            ))}
            {cracks.map((d) => (
              <path key={d} d={d} pathLength={1} className="crack" />
            ))}
          </svg>
        </div>
      </section>

      <div className="joint" />

      {/* Services */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_2fr] md:py-24">
        <div>
          <h2 className="text-5xl md:sticky md:top-28">What we take out</h2>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {services.map((s) => (
            <li key={s.name} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <h3 className="text-2xl font-bold">{s.name}</h3>
              <p className="max-w-prose text-rebar">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* The whale */}
      <section className="bg-asphalt text-slab">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
          <h2 className="text-[clamp(3rem,7vw,5.5rem)] font-black">
            Yes, we once dug up a whale.
          </h2>
          <div className="space-y-5 text-lg text-slab/85 md:pt-3">
            <p>
              One of our more unusual jobs was excavating a whale that went on to become part of the
              Smithsonian's collection. It's not every day you get called to dig one up.
            </p>
            <p>From concrete demolition to technical excavation, we dig with experience.</p>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="text-5xl">Where we work</h2>
          <p className="mt-5 max-w-prose">
            Throughout Pinellas County and the Tampa Bay area, including:
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1.5 font-semibold">
            {site.cities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        {/* Placeholder sits under the map until it finishes loading, then the map fades in over it */}
        <div className="relative h-80 overflow-hidden rounded bg-slab md:h-full md:min-h-96">
          <p className="absolute inset-0 grid place-items-center text-rebar" aria-hidden>
            Loading map…
          </p>
          <iframe
            title="Map of Pinellas County, Florida"
            src="https://www.google.com/maps?q=Pinellas+County,+FL&z=10&output=embed"
            className={`relative h-full w-full border-0 grayscale-[0.6] transition-opacity duration-500 motion-reduce:transition-none ${mapLoaded ? "opacity-100" : "opacity-0"}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setMapLoaded(true)}
          />
        </div>
      </section>
    </>
  );
}
