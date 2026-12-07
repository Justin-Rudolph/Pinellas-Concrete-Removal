import { site, tel } from "@/lib/site";

export default function About() {
  return (
    <>
      <title>About | Pinellas Concrete Removal</title>
      <meta
        name="description"
        content="Family owned and operated, with over 10 years experience in demolition and utility work across Pinellas County."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pt-10 pb-16 md:grid-cols-2 md:items-center md:pt-16 md:pb-24">
        <div>
          <h1 className="text-[clamp(3.25rem,8vw,6rem)] font-black">About us</h1>
          {/* Copy kept word for word from the old site (only the stray quote mark removed) */}
          <p className="mt-7 max-w-prose text-lg">
            With over 10 years experience in demolition and utility work it's no doubt we have a passion
            for concrete removal. We are a family owned and operated business who still incorporates
            family values and the "good on a hand shake" mentality. Our enjoyment of work comes from more
            than just doing what we love every day, It begins at your property. Without the support of
            our customers we could never accomplish our own goals. Our pride in our work is a direct
            reflection of our outstanding reputation in this industry.
          </p>
        </div>
        <img
          src="/images/driveway-removal.jpg"
          alt="Driveway mid-removal with broken concrete, a Case mini excavator and a red dump trailer"
          className="w-full rounded"
        />
      </section>

      <div className="joint" />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.3fr] md:items-center md:py-24">
        <div>
          <h2 className="text-[clamp(2.75rem,6vw,4.5rem)] font-black">Call us today for a free estimate</h2>
          <a
            href={tel(site.phone)}
            className="mt-6 block w-fit font-display text-5xl font-extrabold decoration-mark decoration-[5px] underline-offset-8 hover:underline"
          >
            {site.phone}
          </a>
        </div>
        <img
          src="/images/deere-excavator.jpg"
          alt="John Deere mini excavator lifting a slab of broken concrete"
          className="w-full rounded"
          loading="lazy"
        />
      </section>
    </>
  );
}
