import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/context/DataContext";
import { formatDateShort } from "@/lib/format";
import { slugify } from "@/lib/slug";
import { Seo } from "@/components/public/Seo";
import { CountUp } from "@/components/public/CountUp";
import { Reveal } from "@/components/public/Reveal";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Gem,
  GraduationCap,
  Handshake,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Target,
  TrendingUp,
  Users,
  UsersRound,
} from "lucide-react";

const heroSlide = {
  title: "Promouvoir le leadership féminin et l’excellence dans le secteur hôtelier en Côte d’Ivoire.",
  subtitle: "Un réseau de professionnelles engagées pour un tourisme ivoirien compétitif, inclusif et innovant.",
  image: "/images/site/home-cover.jpg",
};

const pillars = [
  {
    icon: UsersRound,
    title: "Leadership féminin",
    text: "Valoriser les parcours et renforcer la place des femmes dans l’hospitalité.",
  },
  {
    icon: UsersRound,
    title: "Réseautage professionnel",
    text: "Créer des liens et partager les expériences entre professionnelles.",
  },
  {
    icon: GraduationCap,
    title: "Renforcement des capacités",
    text: "Formations, ateliers et partage d’expertises",
  },
  {
    icon: Lightbulb,
    title: "Innovation & digitalisation",
    text: "Promouvoir les solutions numériques dans l’hôtellerie",
  },
  {
    icon: Handshake,
    title: "Partenariats",
    text: "Des collaborations stratégiques pour un secteur performant",
  },
  {
    icon: TrendingUp,
    title: "Développement durable",
    text: "Un tourisme responsable et inclusif",
  },
];

const aboutCards = [
  {
    icon: Target,
    title: "Notre mission",
    text: "Valoriser et renforcer le rôle des femmes dans le secteur hôtelier.",
  },
  {
    icon: Eye,
    title: "Notre vision",
    text: "Faire de la femme un acteur clé de la transformation du tourisme ivoirien.",
  },
  {
    icon: Gem,
    title: "Nos valeurs",
    text: "Leadership, Excellence, Solidarité, Innovation, Inclusion.",
  },
];

const stats = [
  { icon: Users, value: "À confirmer", label: "Membres actifs" },
  { icon: Building2, value: "À confirmer", label: "Établissements représentés" },
  { icon: CalendarDays, value: "À confirmer", label: "Activités organisées" },
  { icon: Handshake, value: "À confirmer", label: "Partenaires" },
];

const talents = [
  { name: "Aïcha Bamba", role: "Directrice commerciale", company: "Lagune Bleue Hôtel", image: "/images/site/talent-new-1.jpg" },
  { name: "Clarisse N’Guessan", role: "Directrice communication", company: "Ivoire Événements", image: "/images/site/talent-new-2.jpg" },
  { name: "Mariam Ouattara", role: "Responsable formation", company: "École Hôtelière de Cocody", image: "/images/site/talent-new-3.jpg" },
  { name: "Aya Kouassi", role: "Revenue Manager", company: "Hôtel Les Jardins d’Abidjan", image: "/images/site/talent-new-4.jpg" },
];

const partners = [
  { name: "Hôtel Ivoire", mark: "HI" },
  { name: "Lagune Hotels", mark: "LH" },
  { name: "École Hôtelière Côte d’Ivoire", mark: "EH" },
  { name: "Tourisme Pro", mark: "TP" },
  { name: "Banque Horizon", mark: "BH" },
  { name: "Saveurs & Savoir", mark: "SS" },
  { name: "Digital Hospitality", mark: "DH" },
  { name: "Fondation Akwaba", mark: "FA" },
];

const pageContainer = "mx-auto w-full max-w-[1320px] px-5 lg:px-10";
const eyebrow = "text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#6B2189]";
const sectionTitle =
  "mt-3 text-[32px] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#1B0F26] sm:text-[42px] lg:text-[50px]";
const sectionLead = "mx-auto mt-4 max-w-[720px] text-[15px] leading-[1.7] text-[#5E5468] sm:text-[16px]";

function eventDateParts(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return { day: "--", month: "" };
  return {
    day: String(date.getDate()).padStart(2, "0"),
    month: date.toLocaleDateString("fr-FR", { month: "short" }).replace(".", ""),
  };
}

export function HomePage() {
  const { news: newsData, events: eventData } = useApp();
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const [consent, setConsent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [contactError, setContactError] = useState("");
  const eventsCarouselRef = useRef<HTMLDivElement>(null);
  const eventCarouselPausedRef = useRef(false);

  const slide = heroSlide;
  const newsCards = newsData.items
    .filter((article) => article.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 6);
  const upcomingEvents = eventData.items
    .filter((event) => event.status === "upcoming")
    .sort((a, b) => a.date.localeCompare(b.date));

  useEffect(() => {
    if (upcomingEvents.length <= 1) return;
    const timer = window.setInterval(() => {
      if (eventCarouselPausedRef.current) return;
      const carousel = eventsCarouselRef.current;
      if (!carousel) return;
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (maxScroll <= 0) return;
      if (carousel.scrollLeft >= maxScroll - 8) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carousel.scrollBy({ left: 300, behavior: "smooth" });
      }
    }, 3500);
    return () => window.clearInterval(timer);
  }, [upcomingEvents.length]);

  return (
    <div className="overflow-hidden bg-white text-[#1E1428]">
      <Seo
        title="Accueil"
        description="L’AFSHCI rassemble les femmes professionnelles du secteur hôtelier ivoirien et valorise leur leadership, leurs compétences et leurs initiatives."
        image={heroSlide.image}
      />

      {/* Hero */}
      <section className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-[#2A0B3B] lg:h-[calc(100svh-114px)] lg:min-h-[640px]">
        <img
          key={slide.image}
          src={slide.image}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[68%_28%] sm:object-[58%_26%] lg:animate-hero-zoom lg:object-[center_30%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(15,4,24,0.96)_0%,rgba(18,5,28,0.82)_26%,rgba(22,7,34,0.44)_52%,rgba(24,8,36,0.16)_76%,rgba(24,8,36,0.3)_100%)]" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(15,4,24,0.88)_0%,rgba(18,5,28,0.56)_36%,rgba(18,5,28,0.08)_68%,transparent_100%)] lg:block" />

        <div className="absolute left-5 top-8 z-10 inline-flex items-center gap-2.5 border border-white/25 bg-black/25 px-3.5 py-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm sm:left-10 lg:top-10">
          <span className="h-1.5 w-1.5 bg-[#E2B34A]" aria-hidden="true" />
          AFSHCI · Côte d’Ivoire
        </div>

        <div className={`relative z-10 ${pageContainer} pb-12 pt-32 sm:pb-16 lg:pb-24`}>
          <div className="max-w-[880px] animate-hero-in text-white">
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#E2B34A]" aria-hidden="true" />
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.2em] text-[#F1C45A] sm:text-[12.5px]">
                Réseau de femmes leaders en hôtellerie
              </p>
            </div>
            <h1 className="mt-5 text-[34px] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-[46px] lg:text-[58px] xl:text-[64px]">
              {slide.title}
            </h1>
            <p className="mt-5 max-w-[600px] text-[15px] font-medium leading-[1.65] text-white/80 sm:text-[17px]">
              {slide.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/a-propos"
                className="group inline-flex h-12 items-center gap-2.5 bg-[#E2B34A] px-6 text-[14px] font-extrabold text-[#2A1238] transition hover:bg-[#F1C45A] sm:px-7"
              >
                Découvrir l’association
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/adherer"
                className="inline-flex h-12 items-center border border-white/40 px-6 text-[14px] font-extrabold text-white transition hover:border-white hover:bg-white hover:text-[#2A0B3B] sm:px-7"
              >
                Devenir membre
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature pillars */}
      <section className="bg-[#F6F4F8] py-16 lg:py-24">
        <div className={pageContainer}>
          <Reveal className="text-center">
            <p className={eyebrow}>Nos priorités</p>
            <h2 className={sectionTitle}>Nos axes d’action</h2>
            <p className={sectionLead}>
              Des initiatives concrètes pour un secteur hôtelier et touristique plus performant, inclusif et durable.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 60}>
                  <article className="group relative flex h-full flex-col overflow-hidden border border-[#E4DEEA] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#4B0F5F] hover:shadow-[0_28px_54px_-34px_rgba(27,15,38,0.45)] lg:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center bg-[#F6F4F8] text-[#4B0F5F] transition group-hover:bg-[#4B0F5F] group-hover:text-white">
                        <Icon className="h-6 w-6" strokeWidth={1.8} />
                      </span>
                      <span className="text-[13px] font-extrabold tracking-[0.12em] text-[#B3A8BD]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 text-[20px] font-extrabold leading-[1.25] tracking-[-0.025em] text-[#1B0F26] lg:text-[21px]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5E5468]">
                      {pillar.text}
                    </p>
                    <span
                      className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#E2B34A] transition-all duration-300 group-hover:w-full"
                      aria-hidden="true"
                    />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section className={`${pageContainer} bg-white py-16 lg:py-24`}>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal direction="left">
            <div className="relative">
              <div
                className="absolute -left-4 -top-4 hidden h-full w-full border border-[#D9D1E0] lg:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden bg-[#F6F4F8]">
                <img
                  src="/images/site/professionnelles-afshci.png"
                  alt="Professionnelles ivoiriennes réunies pour le tourisme"
                  loading="lazy"
                  decoding="async"
                  className="h-[280px] w-full object-cover object-[50%_40%] sm:h-[380px] lg:h-[500px]"
                />
                <span className="absolute bottom-0 left-0 h-[5px] w-28 bg-[#E2B34A]" aria-hidden="true" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className={eyebrow}>À propos de l’AFSHCI</p>
            <h2 className="mt-4 text-[30px] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#1B0F26] sm:text-[38px] lg:text-[44px]">
              Une association engagée pour l’excellence hôtelière
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#5E5468] sm:text-[16px]">
              L’AFSHCI regroupe des femmes professionnelles du secteur hôtelier en Côte d’Ivoire.
              Elle œuvre pour le renforcement du leadership féminin, le partage d’expériences, la
              formation et la promotion d’un tourisme durable et inclusif.
            </p>
            <Link
              to="/a-propos"
              className="group mt-8 inline-flex h-12 items-center gap-2.5 bg-[#2A0B3B] px-7 text-[14px] font-extrabold text-white transition hover:bg-[#4B0F5F]"
            >
              En savoir plus
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3 lg:mt-16 lg:gap-6">
          {aboutCards.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 80}>
                <article className="h-full border-t-[3px] border-[#4B0F5F] bg-[#F6F4F8] p-6 transition duration-300 hover:bg-[#F1EDF5] lg:p-7">
                  <Icon className="h-7 w-7 text-[#4B0F5F]" strokeWidth={1.7} />
                  <h3 className="mt-4 text-[19px] font-extrabold tracking-[-0.02em] text-[#1B0F26]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5E5468]">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Events */}
      <section className="relative overflow-hidden bg-[#1F0A2C] py-16 text-white lg:py-24" aria-labelledby="upcoming-events-title">
        <div
          className="pointer-events-none absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-[#6B2189]/30 blur-[130px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-[1128px] px-5">
          {upcomingEvents.length ? (
            <Reveal>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#F1C45A]">
                    Agenda AFSHCI
                  </p>
                  <h2
                    id="upcoming-events-title"
                    className="mt-3 text-[30px] font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-[40px] lg:text-[46px]"
                  >
                    Événements à venir
                  </h2>
                  <p className="mt-3 max-w-[520px] text-[14.5px] leading-[1.7] text-white/60">
                    Rencontres, formations et temps forts qui rythment la vie du réseau.
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    aria-label="Événements précédents"
                    onClick={() => eventsCarouselRef.current?.scrollBy({ left: -300, behavior: "smooth" })}
                    className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:border-white hover:bg-white hover:text-[#1F0A2C]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Événements suivants"
                    onClick={() => eventsCarouselRef.current?.scrollBy({ left: 300, behavior: "smooth" })}
                    className="flex h-11 w-11 items-center justify-center bg-white text-[#1F0A2C] transition hover:bg-[#E2B34A]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div
                id="events-carousel"
                ref={eventsCarouselRef}
                onMouseEnter={() => { eventCarouselPausedRef.current = true; }}
                onMouseLeave={() => { eventCarouselPausedRef.current = false; }}
                onFocusCapture={() => { eventCarouselPausedRef.current = true; }}
                onBlurCapture={() => { eventCarouselPausedRef.current = false; }}
                onTouchStart={() => { eventCarouselPausedRef.current = true; }}
                onTouchEnd={() => { window.setTimeout(() => { eventCarouselPausedRef.current = false; }, 2000); }}
                className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2"
              >
                {upcomingEvents.map((event) => {
                  const parts = eventDateParts(event.date);
                  return (
                    <article
                      key={event.id}
                      className="flex w-[82vw] max-w-[285px] shrink-0 snap-start flex-col bg-white p-6 text-[#1B0F26] transition duration-300 hover:-translate-y-1 sm:w-[285px] lg:w-[calc((100%-48px)/4)] lg:max-w-none"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="block text-[34px] font-extrabold leading-none tracking-[-0.04em] text-[#1B0F26]">
                            {parts.day}
                          </span>
                          <span className="mt-1.5 block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#6B2189]">
                            {parts.month}
                          </span>
                        </div>
                        <span className="flex h-11 w-11 items-center justify-center bg-[#F6F4F8] text-[#4B0F5F]">
                          <CalendarDays className="h-5 w-5" />
                        </span>
                      </div>
                      <h3 className="mt-5 min-h-[84px] text-[18px] font-extrabold leading-[1.3] tracking-[-0.02em] text-[#1B0F26]">
                        {event.title}
                      </h3>
                      <div className="mt-4 space-y-2.5 border-t border-[#E7E1EC] pt-4 text-[13.5px] leading-[1.5] text-[#5E5468]">
                        <p className="flex items-start gap-2">
                          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#7A2C96]" />
                          <time dateTime={event.date}>{formatDateShort(event.date)}{event.time ? ` · ${event.time}` : ""}</time>
                        </p>
                        <p className="flex items-start gap-2">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A2C96]" />
                          <span>{[event.location, event.city].filter(Boolean).join(", ")}</span>
                        </p>
                      </div>
                      <Link
                        to="/activites#evenements"
                        className="mt-auto inline-flex items-center gap-2 pt-6 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#4B0F5F] transition hover:text-[#2A0B3B]"
                      >
                        Voir l’événement
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          ) : (
            <div className="border border-dashed border-white/20 bg-white/5 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <h2 id="upcoming-events-title" className="text-[24px] font-extrabold tracking-[-0.03em] text-white">
                  Événements à venir
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-white/65">
                  Les prochains rendez-vous seront annoncés après validation de leurs dates et lieux.
                </p>
              </div>
              <Link
                to="/activites#evenements"
                className="mt-4 inline-flex shrink-0 items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#F1C45A] hover:text-white sm:mt-0"
              >
                Consulter les activités <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* News */}
      <section className={`${pageContainer} bg-white py-16 lg:py-24`}>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className={eyebrow}>Actualités</p>
            <h2 className={`${sectionTitle} text-left`}>Nos dernières actualités</h2>
          </div>
          <Link
            to="/actualites"
            className="group inline-flex h-11 shrink-0 items-center gap-2.5 border border-[#1B0F26] px-5 text-[12.5px] font-extrabold uppercase tracking-[0.08em] text-[#1B0F26] transition hover:bg-[#1B0F26] hover:text-white"
          >
            Toutes les actualités
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {newsCards.map((article, index) => (
            <Reveal key={article.title} delay={index * 70} className="h-full">
              <Link
                to={`/actualites/${slugify(article.title)}-${article.id}`}
                className="group flex h-full flex-col border border-[#E7E1EC] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#C9BFD2] hover:shadow-[0_28px_54px_-34px_rgba(27,15,38,0.4)]"
              >
                <div className="relative h-[210px] shrink-0 overflow-hidden bg-[#F6F4F8]">
                  {article.cover ? (
                    <img
                      src={article.cover}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  ) : null}
                  <span className="absolute left-0 top-0 bg-[#4B0F5F] px-3.5 py-2 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-[12.5px] font-medium text-[#7A6F85]">
                    <CalendarDays className="h-3.5 w-3.5" />
                    <time dateTime={article.publishedAt}>{formatDateShort(article.publishedAt)}</time>
                  </p>
                  <h3 className="mt-3 line-clamp-3 min-h-[74px] text-[19px] font-extrabold leading-[1.3] tracking-[-0.025em] text-[#1B0F26] transition group-hover:text-[#4B0F5F]">
                    {article.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-[14px] leading-[1.65] text-[#5E5468]">
                    {article.summary}
                  </p>
                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-3 border-t border-[#ECE7F0] pt-4 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#4B0F5F]">
                      <span>Lire la suite</span>
                      <span className="flex h-8 w-8 items-center justify-center bg-[#F6F4F8] transition group-hover:bg-[#4B0F5F] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        {newsCards.length === 0 ? (
          <p className="mt-6 border border-dashed border-[#D5CDDD] bg-[#F6F4F8] p-6 text-[14px] leading-[1.7] text-[#5E5468]">
            Les prochaines actualités validées par l’association seront publiées ici.
          </p>
        ) : null}
      </section>

      {/* Stats band */}
      <section className="border-y border-[#E4DEEA] bg-[#F6F4F8]">
        <div className={`${pageContainer} py-12 lg:py-16`}>
          <div className="grid gap-9 lg:grid-cols-[320px_1fr] lg:items-center lg:gap-12">
            <div>
              <p className={eyebrow}>Repères</p>
              <h2 className="mt-3 text-[28px] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#1B0F26] sm:text-[34px]">
                L’AFSHCI en chiffres
              </h2>
              <p className="mt-3 text-[12.5px] leading-[1.6] text-[#7A6F85]">
                Chiffres non affichés tant qu’ils n’ont pas été confirmés par l’AFSHCI.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-[#DCD5E3]">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="px-1 lg:px-6 lg:first:pl-0 lg:last:pr-0">
                    <Icon className="h-6 w-6 text-[#6B2189]" strokeWidth={1.7} />
                    <CountUp
                      value={stat.value}
                      className="mt-4 block text-[20px] font-extrabold leading-tight tracking-[-0.03em] text-[#1B0F26] sm:text-[24px]"
                    />
                    <p className="mt-1.5 text-[13px] font-medium leading-[1.45] text-[#5E5468]">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Member profiles */}
      <section className={`${pageContainer} bg-white py-16 lg:py-24`} aria-labelledby="talents-title">
        <Reveal className="text-center">
          <p className={eyebrow}>Le réseau en lumière</p>
          <h2 id="talents-title" className={sectionTitle}>Nos femmes, nos talents</h2>
          <p className={sectionLead}>
            Des parcours et des expertises qui font rayonner l’hospitalité ivoirienne.
          </p>
          <p className="mt-3 text-[12.5px] font-medium text-[#7A6F85]">
            Noms et fonctions fictifs — exemples de maquette.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {talents.map((profile, index) => (
            <Reveal key={profile.name} delay={index * 70} className="h-full">
              <article className="group flex h-full flex-col border border-[#E7E1EC] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#C9BFD2] hover:shadow-[0_28px_54px_-34px_rgba(27,15,38,0.4)]">
                <div className="relative h-[290px] overflow-hidden bg-[#F6F4F8]">
                  <img
                    src={profile.image}
                    alt={`Portrait illustratif de ${profile.name}, profil fictif de la maquette AFSHCI`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_30%] transition duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-0 top-0 bg-white px-3 py-1.5 text-[11px] font-extrabold tracking-[0.14em] text-[#4B0F5F]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="border-t border-[#ECE7F0] p-5 lg:p-6">
                  <h3 className="text-[18px] font-extrabold tracking-[-0.025em] text-[#1B0F26]">
                    {profile.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] font-bold text-[#6B2189]">{profile.role}</p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#5E5468]">{profile.company}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/membres"
            className="group inline-flex h-12 items-center gap-2.5 bg-[#2A0B3B] px-7 text-[14px] font-extrabold text-white transition hover:bg-[#4B0F5F]"
          >
            Annuaire des membres
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-[#F6F4F8] py-16 lg:py-24">
        <div className={pageContainer}>
          <Reveal className="text-center">
            <p className={eyebrow}>Ils nous accompagnent</p>
            <h2 className={sectionTitle}>Nos partenaires</h2>
            <p className="mt-3 text-[12.5px] font-medium text-[#7A6F85]">Exemples de maquette</p>
          </Reveal>
          <Reveal delay={100} className="mt-10 lg:mt-12">
            <div className="grid grid-cols-2 gap-px border border-[#E1DBE8] bg-[#E1DBE8] lg:grid-cols-4">
              {partners.map((partner) => (
                <article
                  key={partner.name}
                  className="group flex min-h-[140px] flex-col items-center justify-center gap-3.5 bg-white px-4 py-7 text-center transition hover:bg-[#FBF9FD]"
                >
                  <span className="flex h-12 w-12 items-center justify-center bg-[#F1EEF4] text-[15px] font-extrabold tracking-[0.04em] text-[#4B0F5F] transition group-hover:bg-[#4B0F5F] group-hover:text-white">
                    {partner.mark}
                  </span>
                  <h3 className="max-w-[190px] text-[13.5px] font-bold leading-[1.35] text-[#1B0F26]">
                    {partner.name}
                  </h3>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative overflow-hidden bg-[#2A0B3B] text-white">
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] bg-[linear-gradient(115deg,transparent_0%,rgba(107,33,137,0.55)_45%,rgba(75,15,95,0.2)_100%)] lg:block"
          aria-hidden="true"
        />
        <div className={`relative ${pageContainer} py-14 lg:py-20`}>
          <Reveal delay={80} className="grid gap-10 lg:grid-cols-[1fr_460px] lg:items-center lg:gap-16">
            <div>
              <p className="flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#F1C45A]">
                <span className="h-[3px] w-8 bg-[#E2B34A]" aria-hidden="true" />
                Newsletter
              </p>
              <h2 className="mt-4 max-w-[560px] text-[28px] font-extrabold leading-[1.08] tracking-[-0.04em] text-white sm:text-[36px] lg:text-[42px]">
                Restez informé(e) de nos actualités
              </h2>
              <p className="mt-4 max-w-[560px] text-[15px] leading-[1.75] text-white/70">
                Inscrivez-vous par e-mail ou WhatsApp pour recevoir les actualités et les informations de l’association.
                Cette maquette ne transmet encore aucune coordonnée à un service d’envoi.
              </p>
            </div>

            <div className="border border-white/15 bg-white p-5 text-[#1B0F26] sm:p-6">
              {subscribed ? (
                <p role="status" className="flex items-start gap-3 text-[14px] font-semibold leading-[1.65] text-[#26784B]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  {channel === "email"
                    ? "Formulaire de démonstration validé : aucune adresse e-mail n’a été transmise."
                    : "Formulaire de démonstration validé : aucun numéro WhatsApp n’a été transmis."}
                </p>
              ) : (
                <form
                  className="grid gap-3"
                  noValidate
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (channel === "email") {
                      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
                      if (!validEmail) {
                        setContactError("Veuillez saisir une adresse e-mail valide.");
                        return;
                      }
                    } else {
                      const digits = whatsapp.replace(/\D/g, "");
                      if (digits.length < 8 || !whatsapp.trim().startsWith("+")) {
                        setContactError("Saisissez un numéro WhatsApp au format international (ex. +225 07 00 00 00 00).");
                        return;
                      }
                    }
                    if (!consent) {
                      setContactError("Veuillez accepter de recevoir les communications de l’AFSHCI.");
                      return;
                    }
                    setContactError("");
                    setSubscribed(true);
                  }}
                >
                  <h3 className="text-[17px] font-extrabold tracking-[-0.02em] text-[#1B0F26]">
                    Choisissez votre canal de réception
                  </h3>
                  <div role="group" aria-label="Canal de réception" className="grid grid-cols-2 gap-1 bg-[#F1EEF4] p-1">
                    <button
                      type="button"
                      aria-pressed={channel === "email"}
                      onClick={() => {
                        setChannel("email");
                        setSubscribed(false);
                        setContactError("");
                      }}
                      className={`flex h-10 items-center justify-center gap-1.5 text-[13px] font-bold transition ${
                        channel === "email" ? "bg-[#4B0F5F] text-white" : "text-[#5E5468] hover:bg-white"
                      }`}
                    >
                      <Mail className="h-4 w-4" />
                      E-mail
                    </button>
                    <button
                      type="button"
                      aria-pressed={channel === "whatsapp"}
                      onClick={() => {
                        setChannel("whatsapp");
                        setSubscribed(false);
                        setContactError("");
                      }}
                      className={`flex h-10 items-center justify-center gap-1.5 text-[13px] font-bold transition ${
                        channel === "whatsapp" ? "bg-[#4B0F5F] text-white" : "text-[#5E5468] hover:bg-white"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </button>
                  </div>
                  {channel === "email" ? (
                    <label className="min-w-0">
                      <span className="sr-only">Votre adresse e-mail</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          setContactError("");
                        }}
                        aria-invalid={Boolean(contactError)}
                        placeholder="Votre adresse e-mail"
                        className="h-12 w-full border border-[#DCD5E3] bg-white px-3.5 text-[14px] text-[#1B0F26] outline-none placeholder:text-[#A095AA] focus:border-[#4B0F5F] focus:ring-2 focus:ring-[#4B0F5F]/15"
                      />
                    </label>
                  ) : (
                    <label className="min-w-0">
                      <span className="sr-only">Votre numéro WhatsApp</span>
                      <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={whatsapp}
                        onChange={(event) => {
                          setWhatsapp(event.target.value);
                          setContactError("");
                        }}
                        aria-invalid={Boolean(contactError)}
                        placeholder="+225 07 00 00 00 00"
                        className="h-12 w-full border border-[#DCD5E3] bg-white px-3.5 text-[14px] text-[#1B0F26] outline-none placeholder:text-[#A095AA] focus:border-[#4B0F5F] focus:ring-2 focus:ring-[#4B0F5F]/15"
                      />
                      <span className="mt-1.5 block text-[11px] leading-4 text-[#7A6F85]">
                        Format international avec l’indicatif du pays (ex. +225).
                      </span>
                    </label>
                  )}
                  {contactError ? (
                    <p role="alert" className="border border-red-100 bg-red-50 px-3 py-2 text-[12px] leading-4 text-red-700">
                      {contactError}
                    </p>
                  ) : null}
                  <label className="flex items-start gap-2 text-[11.5px] leading-[1.5] text-[#5E5468]">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(event) => {
                        setConsent(event.target.checked);
                        setContactError("");
                      }}
                      className="mt-0.5 h-4 w-4 accent-[#4B0F5F]"
                    />
                    <span>
                      J’accepte de recevoir les communications de l’AFSHCI par {channel === "email" ? "e-mail" : "WhatsApp"}. Consultez la{" "}
                      <Link to="/politique-confidentialite" className="font-semibold text-[#4B0F5F] underline">
                        politique de confidentialité
                      </Link>.
                    </span>
                  </label>
                  <button
                    type="submit"
                    className="h-12 w-full bg-[#E2B34A] px-5 text-[14px] font-extrabold text-[#2A1238] transition hover:bg-[#F1C45A]"
                  >
                    S’inscrire par {channel === "email" ? "e-mail" : "WhatsApp"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
