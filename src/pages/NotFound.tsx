import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <title>Page not found | Pinellas Concrete Removal</title>
      <h1 className="text-[clamp(3.25rem,8vw,6rem)] font-black">This page has been removed.</h1>
      <p className="mt-6 max-w-prose">The address may be old or mistyped.</p>
      <Link to="/" className="mt-6 inline-block font-semibold underline decoration-mark decoration-2 underline-offset-4">
        Go to the home page
      </Link>
    </section>
  );
}
