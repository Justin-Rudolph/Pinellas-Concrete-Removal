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
      <header className="border-b border-border bg-concrete">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link to="/" className="font-display text-xl font-extrabold leading-none uppercase sm:text-2xl">
            Pinellas Concrete
            <br className="sm:hidden" /> Removal
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end
                className={({ isActive }) =>
                  `rounded px-2.5 py-2 text-[0.95rem] font-semibold ${isActive ? "underline decoration-mark decoration-[3px] underline-offset-[6px]" : "hover:underline hover:underline-offset-[6px]"}`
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

      <footer className="bg-asphalt pb-24 text-slab md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8">
          <p className="font-display text-2xl font-extrabold leading-none uppercase">Pinellas Concrete Removal</p>
          <a className="hover:underline" href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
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
