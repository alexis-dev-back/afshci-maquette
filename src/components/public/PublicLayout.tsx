import { Outlet, useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Youtube,
} from "lucide-react";
import { PublicHeader } from "@/components/public/PublicHeader";
import { SiteLogo } from "@/components/public/SiteLogo";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/afshci", icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/afshci", icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/afshci", icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@afshci", icon: Youtube },
];

export function PublicLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <div className="min-h-[100dvh] bg-white font-sans text-[#2E163C]">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded bg-white px-4 py-3 text-[#4B0F5F] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu principal
      </a>
      <PublicHeader />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="bg-[#3B0E4C] text-white">
        <div className="mx-auto grid max-w-[1024px] gap-6 px-5 pb-5 pt-6 text-white sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.25fr_0.8fr_1fr_1.25fr] lg:gap-8 lg:px-[60px] xl:max-w-[1200px]">
          <div>
            <SiteLogo inverse className="[&>img]:h-[56px] [&>img]:w-[56px] [&_span>span:first-child]:text-[23px]" />
            <p className="mt-3 max-w-[290px] text-[11.5px] leading-[18px] text-white/65">
              Un réseau de femmes leaders engagées pour l’excellence, l’innovation et le
              développement du secteur hôtelier en Côte d’Ivoire.
            </p>
          </div>

          <div>
            <h2 className="text-[13px] font-bold tracking-[-0.01em]">Liens utiles</h2>
            <ul className="mt-2.5 space-y-1 text-[12px] leading-6 text-white/65">
              <li><Link to="/" className="transition hover:text-[#F1C45A]">Accueil</Link></li>
              <li><Link to="/a-propos" className="transition hover:text-[#F1C45A]">À propos</Link></li>
              <li><Link to="/membres" className="transition hover:text-[#F1C45A]">Nos membres</Link></li>
              <li><Link to="/activites" className="transition hover:text-[#F1C45A]">Nos activités</Link></li>
              <li><Link to="/actualites" className="transition hover:text-[#F1C45A]">Actualités</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-bold tracking-[-0.01em]">Ressources</h2>
            <ul className="mt-2.5 space-y-1 text-[12px] leading-6 text-white/65">
              <li><Link to="/ressources" className="transition hover:text-[#F1C45A]">Documents</Link></li>
              <li><Link to="/ressources" className="transition hover:text-[#F1C45A]">Publications</Link></li>
              <li><Link to="/ressources" className="transition hover:text-[#F1C45A]">Galerie média</Link></li>
              <li><Link to="/ressources#faq" className="transition hover:text-[#F1C45A]">FAQ</Link></li>
            </ul>
            <h2 className="mt-5 text-[13px] font-bold tracking-[-0.01em]">Adhésion</h2>
            <ul className="mt-2.5 space-y-1 text-[12px] leading-6 text-white/65">
              <li><Link to="/adherer" className="transition hover:text-[#F1C45A]">Devenir membre</Link></li>
              <li><Link to="/adherer" className="transition hover:text-[#F1C45A]">Conditions d’adhésion</Link></li>
              <li><Link to="/adherer" className="transition hover:text-[#F1C45A]">Formulaire d’adhésion</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-bold tracking-[-0.01em]">Contact</h2>
            <ul className="mt-2.5 space-y-1 text-[12px] leading-6 text-white/65">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F1C45A]" />
                Abidjan, Côte d’Ivoire
              </li>
              <li>
                <a href="mailto:contact@afshci.ci" className="flex items-center gap-2 transition hover:text-[#F1C45A]">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#F1C45A]" />
                  contact@afshci.ci
                </a>
              </li>
            </ul>
            <div className="mt-3 flex items-center gap-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#3B0E4C] transition hover:bg-[#F1C45A]"
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1024px] flex-col gap-1 px-5 py-2.5 text-[10.5px] text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-[60px] xl:max-w-[1200px]">
            <span>© 2026 AFSHCI. Tous droits réservés.</span>
            <nav className="flex flex-wrap items-center gap-x-3 gap-y-1" aria-label="Liens légaux">
              <Link to="/mentions-legales" className="transition hover:text-white">Mentions légales</Link>
              <span className="text-white/20">|</span>
              <Link to="/politique-confidentialite" className="transition hover:text-white">Politique de confidentialité</Link>
              <span className="text-white/20">|</span>
              <Link to="/plan-du-site" className="transition hover:text-white">Plan du site</Link>
              <span className="text-white/20">|</span>
              <Link to="/login" className="transition hover:text-[#F1C45A]">Administration</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
