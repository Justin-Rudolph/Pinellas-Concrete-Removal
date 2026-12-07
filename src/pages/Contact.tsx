import { useState, type FormEvent } from "react";
import { site, tel } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  // Web3Forms emails each submission to the address the access key was created for (site.email).
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: site.web3formsKey,
          from_name: "pinellasconcreteremoval.com",
          subject: data.subject ? `Website: ${data.subject}` : `Website message from ${data.name}`,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <title>Contact | Pinellas Concrete Removal</title>
      <meta name="description" content="Contact Garry at Pinellas Concrete Removal. Serving Pinellas County and Tampa Bay." />

      <section className="mx-auto grid max-w-6xl gap-14 px-5 pt-10 pb-20 md:grid-cols-[1fr_1.2fr] md:pt-16 md:pb-28">
        <div>
          <h1 className="text-[clamp(3.25rem,8vw,6rem)] font-black">Contact</h1>
          <a
            href={tel(site.phone)}
            className="mt-6 block w-fit font-display text-5xl font-extrabold decoration-mark decoration-[5px] underline-offset-8 hover:underline"
          >
            {site.phone}
          </a>

          <ul className="mt-10 divide-y divide-border border-y border-border">
            {site.contacts.map((c) => (
              <li key={c.name} className="py-4">
                <h2 className="text-2xl">{c.name}</h2>
                {c.email && (
                  <a className="block break-all hover:underline" href={`mailto:${c.email}`}>{c.email}</a>
                )}
                <a className="block hover:underline" href={tel(c.phone)}>{c.phone}</a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={send} className="self-start rounded bg-slab p-6 sm:p-8">
          <h2 className="text-3xl">Talk to us</h2>
          {/* Spam trap: humans never see or tick this */}
          <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} />
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Name *</span>
              <input name="name" required autoComplete="name" className="field" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Email *</span>
              <input name="email" type="email" required autoComplete="email" className="field" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold">Subject</span>
              <input name="subject" className="field" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold">Message</span>
              <textarea name="message" rows={6} className="field" />
            </label>
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 w-full rounded bg-asphalt px-8 py-3.5 font-semibold text-slab hover:bg-asphalt/90 disabled:opacity-60 sm:w-auto"
          >
            {status === "sending" ? "Sending…" : "Send"}
          </button>
          <p role="status" className="mt-4 min-h-6 font-semibold">
            {status === "sent" && "Your details were sent successfully!"}
            {status === "error" && (
              <>
                Your message didn't go through. Please call{" "}
                <a className="underline" href={tel(site.phone)}>{site.phone}</a> instead.
              </>
            )}
          </p>
        </form>
      </section>
    </>
  );
}
