import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import { site, tel } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={tel(site.phone)}
      className={cn("inline-flex items-center gap-2 rounded bg-mark px-4 py-2.5 font-semibold text-asphalt hover:brightness-95", className)}
    >
      <Phone className="size-4" aria-hidden />
      Call {site.phone}
    </a>
  );
}

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-svh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-slab focus:px-3 focus:py-2">
        Skip to content
      </a>
      {/* Black like the footer so the logo's own black background blends in */}
      <header className="sticky top-0 z-40 bg-black text-slab [&_:focus-visible]:outline-mark">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:gap-4">
          <Link to="/" className="shrink-0">
            <img
              src="/images/logo.jpg"
              alt="Pinellas Concrete Removal & Excavation Services, home"
              width={640}
              height={229}
              className="h-10 w-auto sm:h-12 md:h-16"
            />
          </Link>
          <nav aria-label="Main" className="flex items-center sm:gap-2">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end
                className={({ isActive }) =>
                  `rounded px-2 py-2 text-[0.95rem] font-semibold sm:px-2.5 ${isActive ? "underline decoration-mark decoration-[3px] underline-offset-[6px]" : "hover:underline hover:underline-offset-[6px]"}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <CallButton className="ml-2 hidden md:inline-flex" />
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      {/* Pure black so the logo's own black background blends in */}
      <footer className="bg-black pb-24 text-slab md:pb-0 [&_:focus-visible]:outline-mark">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8">
          <img
            src="/images/logo.jpg"
            alt="Pinellas Concrete Removal & Excavation Services"
            width={640}
            height={229}
            loading="lazy"
            className="h-auto w-50 sm:w-60"
          />
          <a className="rounded p-1 hover:text-mark" href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
            {/* Facebook logo (Simple Icons, CC0) */}
            <svg viewBox="0 0 24 24" className="size-8" fill="currentColor" aria-hidden>
              <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
            </svg>
          </a>
          <p className="w-full text-sm text-slab/60">© {new Date().getFullYear()} Pinellas Concrete Removal</p>
        </div>
      </footer>

      {/* Phones get a call button that stays put */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-asphalt/20 bg-concrete/95 p-3 backdrop-blur md:hidden">
        <CallButton className="w-full justify-center py-3.5 text-lg" />
      </div>
    </div>
  );
}
