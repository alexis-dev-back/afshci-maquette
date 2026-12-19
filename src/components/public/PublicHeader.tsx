import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Search,
  X,
  Youtube,
} from "lucide-react";
import { publicNav } from "@/data/publicNav";
import { cn } from "@/lib/cn";
import { SiteLogo } from "@/components/public/SiteLogo";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/afshci", icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/afshci", icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/afshci", icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@afshci", icon: Youtube },
];

export function PublicHeader() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="bg-[#4B0F5F] text-white">
        <div className="mx-auto flex h-[34px] max-w-[1200px] items-center justify-between px-5 text-[11.5px] sm:px-10 lg:px-[60px]">
          <div className="flex items-center gap-5">
            <a
              href="mailto:contact@afshci.ci"
              className="inline-flex items-center gap-2 transition hover:text-[#E9BC55]"
            >
              <Mail className="h-3 w-3" />
              <span>contact@afshci.ci</span>
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden text-[11px] text-white/85 sm:inline">Suivez-nous sur :</span>
            <div className="flex items-center gap-1.5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#4B0F5F] transition hover:bg-[#E9BC55]"
                  >
                    <Icon className="h-3 w-3" strokeWidth={2.2} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[82px] max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-10 lg:px-[60px]">
        <SiteLogo />

        <nav className="hidden items-center lg:flex" aria-label="Navigation principale">
          {publicNav.map((item) => {
            const active =
              item.to === "/"
                ? location.pathname === "/"
                : location.pathname === item.to ||
                  location.pathname.startsWith(`${item.to}/`);

            return (
              <div key={item.label} className="group relative">
                <NavLink
                  to={item.to}
                  className={cn(
                    "relative flex h-[82px] items-center gap-1 whitespace-nowrap px-1.5 text-[12.5px] font-medium transition hover:text-[#6B2189] xl:px-3 xl:text-[13.5px]",
                    active ? "text-[#6B2189]" : "text-[#382E42]",
                  )}
                >
                  <span>{item.label}</span>
                  {item.children ? (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  ) : null}
                  <span
                    className={cn(
                      "absolute bottom-0 left-1.5 right-1.5 h-[2px] rounded-full bg-[#6B2189] transition-opacity",
                      active ? "opacity-100" : "opacity-0",
                    )}
                  />
                </NavLink>
                {item.children ? (
                  <div className="invisible absolute left-0 top-full z-30 min-w-[215px] translate-y-1 rounded-lg border border-[#ECE6F0] bg-white py-2 opacity-0 shadow-[0_18px_38px_-20px_rgba(45,12,60,0.3)] transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.to}
                        className="block px-4 py-2 text-[12.5px] text-[#4D465C] transition hover:bg-[#F8F1FB] hover:text-[#6B2189]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen((value) => !value)}
            aria-label={searchOpen ? "Fermer la recherche" : "Rechercher"}
            aria-expanded={searchOpen}
            aria-controls="public-search-panel"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#382E42] transition hover:bg-[#F6F0F9] hover:text-[#6B2189]"
          >
            {searchOpen ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
          </button>
          <Link
            to="/adherer"
            className="hidden h-[38px] items-center justify-center rounded-[4px] bg-[#E2B34A] px-4 text-[13px] font-bold text-[#422709] transition hover:bg-[#EDC463] sm:inline-flex"
          >
            Adhérer
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="public-mobile-menu"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#382E42] transition hover:bg-[#F6F0F9] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div id="public-search-panel" className="border-t border-[#EEE8F2] bg-white shadow-[0_14px_24px_-22px_rgba(45,12,60,0.4)]">
          <form
            className="mx-auto flex max-w-[1200px] items-center gap-3 px-5 py-3 sm:px-10 lg:px-[60px]"
            onSubmit={(event) => {
              event.preventDefault();
              window.location.assign(`/actualites?q=${encodeURIComponent(query)}`);
            }}
          >
            <Search className="h-4 w-4 text-[#8A7A95]" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher une actualité, un événement…"
              className="h-9 flex-1 bg-transparent text-sm outline-none placeholder:text-[#A498AD]"
            />
            <button
              type="submit"
              className="rounded-[4px] bg-[#6B2189] px-4 py-2 text-xs font-semibold text-white"
            >
              Rechercher
            </button>
          </form>
        </div>
      ) : null}

      {open ? (
        <div id="public-mobile-menu" className="border-t border-[#EEE8F2] bg-white lg:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col px-5 py-3 sm:px-10" aria-label="Navigation mobile">
            {publicNav.map((item) => item.children ? (
              <details key={item.label} className="border-b border-[#F4EFF7] py-2.5 last:border-0">
                <summary className="cursor-pointer list-none text-[14px] font-medium text-[#3B3145]">
                  {item.label}
                </summary>
                <div className="mt-2 flex flex-col border-l-2 border-[#E5CEF1] pl-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.to}
                      onClick={() => setOpen(false)}
                      className="py-2 text-[13px] text-[#5F5268] hover:text-[#6B2189]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-[#F4EFF7] py-2.5 text-[14px] font-medium text-[#3B3145] last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/adherer"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-[4px] bg-[#E2B34A] px-5 py-2.5 text-center text-sm font-bold text-[#422709]"
            >
              Adhérer
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
