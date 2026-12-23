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

const pageContainer = "mx-auto w-full max-w-[1024px] px-5 xl:max-w-[1160px]";
const narrowContainer = "mx-auto w-full max-w-[988px] px-5 xl:max-w-[1128px]";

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
        carousel.scrollBy({ left: 280, behavior: "smooth" });
      }
    }, 3500);
    return () => window.clearInterval(timer);
  }, [upcomingEvents.length]);


  return (
    <div className="overflow-hidden bg-white text-[#2E163C]">
      <Seo
        title="Accueil"
        description="L’AFSHCI rassemble les femmes professionnelles du secteur hôtelier ivoirien et valorise leur leadership, leurs compétences et leurs initiatives."
        image={heroSlide.image}
      />
      {/* Hero */}
      <section className="relative isolate h-[calc(100svh-116px)] min-h-[540px] overflow-hidden bg-[#3B0D4E]">
        <img
          key={slide.image}
          src={slide.image}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain object-top lg:animate-hero-zoom lg:object-cover lg:object-[55%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(48,8,62,0.92)_0%,rgba(58,11,75,0.82)_35%,rgba(70,15,89,0.56)_55%,rgba(76,17,95,0.18)_75%,rgba(76,17,95,0)_92%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(39,6,51,0.12)_0%,rgba(39,6,51,0)_42%,rgba(39,6,51,0.08)_100%)]" />

        <div className={`relative z-10 ${pageContainer} h-full`}>
          <div className="flex h-full max-w-[760px] animate-hero-in flex-col justify-end pt-12 pb-16 text-white lg:pb-24 lg:pl-[86px]">
            <h1 className="max-w-[720px] text-[34px] font-extrabold leading-[1.07] tracking-[-0.035em] sm:text-[44px] lg:text-[52px] xl:text-[56px]">
              {slide.title}
            </h1>
            <p className="mt-4 max-w-[560px] text-[15px] font-medium leading-[1.6] text-white/90 sm:text-[17px] lg:text-[18px]">
              {slide.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/a-propos"
                className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#E2B34A] px-5 text-[14px] font-bold text-[#432808] transition hover:bg-[#EFC55E] sm:h-12 sm:px-6 sm:text-[15px]"
              >
                Découvrir l’association
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/adherer"
                className="inline-flex h-11 items-center rounded-[4px] border border-white/90 px-5 text-[14px] font-semibold text-white transition hover:bg-white/10 sm:h-12 sm:px-6 sm:text-[15px]"
              >
                Devenir membre
              </Link>
            </div>
          </div>
        </div>


      </section>

      {/* Feature pillars */}
      <section className="relative z-20 mt-10 w-full bg-[#F8F4FA] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1128px] px-5">
          <Reveal className="text-center">
            <h2 className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#5B0A75] sm:text-[42px] lg:text-[52px]">
              Nos axes d’action
            </h2>
            <span className="mx-auto mt-3 block h-[7px] w-[138px] rounded-full bg-[#F4B400]" aria-hidden="true" />
            <p className="mx-auto mt-5 max-w-[920px] text-[16px] leading-[1.6] text-[#3E3751] sm:text-[18px] lg:text-[20px]">
              Des initiatives concrètes pour un secteur hôtelier et touristique plus performant, inclusif et durable.
            </p>
          </Reveal>

          <Reveal
            delay={120}
            className="mt-8 grid grid-cols-2 overflow-hidden rounded-[26px] border border-[#DCCFE5] bg-white px-2 py-5 shadow-[0_18px_38px_-28px_rgba(43,11,59,0.42)] sm:grid-cols-3 lg:grid-cols-6 lg:px-0 lg:py-7"
          >
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className={`flex min-h-[230px] flex-col items-center px-3 py-3 text-center sm:min-h-[250px] lg:min-h-[300px] lg:px-4 ${
                    index % 2 === 1 ? "border-l border-[#E5DCEA]" : ""
                  } ${index >= 2 ? "border-t border-[#E5DCEA] sm:border-t-0" : ""} ${index % 3 === 1 ? "sm:border-l sm:border-[#E5DCEA]" : ""} ${index % 3 === 2 ? "sm:border-l sm:border-[#E5DCEA]" : ""} lg:border-t-0 lg:border-l lg:border-[#E5DCEA]`}
                >
                  <Icon className="h-12 w-12 text-[#95009F] sm:h-14 sm:w-14" strokeWidth={1.8} />
                  <h3 className="mt-4 min-h-[64px] text-[16px] font-extrabold leading-[21px] text-[#5B0A75] sm:text-[17px] sm:leading-[23px] lg:text-[20px] lg:leading-[26px]">
                    {pillar.title}
                  </h3>
                  <span className="mt-1 h-[6px] w-[54px] rounded-full bg-[#F4B400]" aria-hidden="true" />
                  <p className="mt-4 max-w-[170px] text-[14px] leading-[21px] text-[#3E3751] sm:text-[15px] sm:leading-[23px] lg:text-[16px] lg:leading-[24px]">
                    {pillar.text}
                  </p>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section className={`${pageContainer} py-10 sm:py-14 lg:py-16`}>
        <div className="grid items-stretch gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] xl:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.75fr)] lg:gap-8">
          <Reveal direction="left" className="h-full">
            <div className="relative h-[260px] overflow-hidden rounded-tl-[32px] rounded-bl-[32px] rounded-tr-[10px] rounded-br-[10px] bg-[#F3EDF6] sm:h-[360px] lg:h-full lg:min-h-[460px]">
              <img
                src="/images/site/professionnelles-afshci.png"
                alt="Professionnelles ivoiriennes réunies pour le tourisme"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_42%]"
              />
              <div className="absolute inset-y-0 right-0 w-[26px] overflow-hidden" aria-hidden="true">
                <div className="absolute -right-16 top-[-20px] h-[130%] w-[100px] rotate-[10deg] rounded-[999px] bg-[#E2B34A]" />
                <div className="absolute -right-20 top-[-25px] h-[140%] w-[100px] rotate-[10deg] rounded-[999px] border-r-[22px] border-[#6B2189]" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="flex h-full flex-col justify-center">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#681F7B]">
              À propos de l’AFSHCI
            </p>
            <span className="mt-3 h-[7px] w-[128px] rounded-full bg-[#E2B34A]" aria-hidden="true" />
            <h2 className="mt-5 text-[28px] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#5B0A75] sm:text-[34px] lg:text-[38px]">
              Une association engagée pour l’excellence hôtelière
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#40364A] sm:text-[16px]">
              L’AFSHCI regroupe des femmes professionnelles du secteur hôtelier en Côte d’Ivoire.
              Elle œuvre pour le renforcement du leadership féminin, le partage d’expériences, la
              formation et la promotion d’un tourisme durable et inclusif.
            </p>
            <Link
              to="/a-propos"
              className="mt-7 inline-flex h-14 w-full items-center justify-center gap-3 rounded-[8px] bg-[#E2B34A] px-6 text-[16px] font-extrabold text-[#432808] transition hover:bg-[#EFC55E] sm:text-[17px]"
            >
              En savoir plus
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>

          <Reveal direction="right" delay={200}>
            <div className="divide-y divide-[#ECE5F0] rounded-[18px] border border-[#E8DFEC] bg-white px-5 py-4 lg:px-6 lg:py-5">
              {aboutCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-[#681F7B]">
                      <Icon className="h-9 w-9" strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0 pt-0.5">
                      <span className="block text-[20px] font-extrabold leading-[24px] text-[#5B0A75]">
                        {item.title}
                      </span>
                      <span className="mt-2 block text-[14.5px] leading-[21px] text-[#40364A] sm:text-[15.5px] sm:leading-[23px]">
                        {item.text}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {upcomingEvents.length ? (
        <section className={`${narrowContainer} py-8`} aria-labelledby="upcoming-events-title">
          <Reveal>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#7A2C96]">Agenda AFSHCI</p>
                <h2 id="upcoming-events-title" className="mt-2 text-[26px] font-extrabold leading-[1.15] text-[#341342] sm:text-[30px]">Événements à venir</h2>
              </div>
              <div className="flex gap-2">
                <button type="button" aria-label="Événements précédents" onClick={() => eventsCarouselRef.current?.scrollBy({ left: -280, behavior: "smooth" })} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD0E5] text-[#681F7B] transition hover:bg-[#F8F4FA]">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" aria-label="Événements suivants" onClick={() => eventsCarouselRef.current?.scrollBy({ left: 280, behavior: "smooth" })} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#681F7B] text-white transition hover:bg-[#4B0F5F]">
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
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {upcomingEvents.map((event) => (
                <article key={event.id} className="w-[82vw] max-w-[270px] shrink-0 snap-start rounded-[14px] border border-[#E7DEE9] bg-white p-5 shadow-[0_14px_32px_-24px_rgba(43,11,59,0.38)] sm:w-[260px] lg:w-[calc((100%-48px)/4)] lg:max-w-none">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EDF6] text-[#681F7B]">
                    <CalendarDays className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 min-h-[76px] text-[17px] font-extrabold leading-[25px] text-[#341342]">{event.title}</h3>
                  <div className="mt-4 space-y-3 border-t border-[#ECE5F0] pt-4 text-[13.5px] leading-[20px] text-[#655A6E]">
                    <p className="flex items-start gap-2">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#7A2C96]" />
                      <time dateTime={event.date}>{formatDateShort(event.date)}{event.time ? ` · ${event.time}` : ""}</time>
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A2C96]" />
                      <span>{[event.location, event.city].filter(Boolean).join(", ")}</span>
                    </p>
                  </div>
                  <Link to="/activites#evenements" className="mt-5 inline-flex items-center gap-2 text-[13.5px] font-bold text-[#681F7B] hover:underline">Voir l’événement <ArrowRight className="h-4 w-4" /></Link>
                </article>
              ))}
            </div>
          </Reveal>
        </section>
      ) : (
        <section className={`${narrowContainer} py-8`} aria-labelledby="upcoming-home-title">
          <div className="rounded-2xl border border-dashed border-[#DCCCE4] bg-[#F8F4FA] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h2 id="upcoming-home-title" className="text-xl font-bold text-[#341342]">Événements à venir</h2>
              <p className="mt-2 text-sm leading-6 text-[#655A6E]">Les prochains rendez-vous seront annoncés après validation de leurs dates et lieux.</p>
            </div>
            <Link to="/activites#evenements" className="mt-4 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#6B2189] hover:underline sm:mt-0">
              Consulter les activités <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {/* News */}
      <section className={`${narrowContainer} py-10`}>
        <Reveal className="flex items-end justify-between gap-4">
          <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#341342] sm:text-[30px]">
            Nos dernières actualités
          </h2>
          <Link
            to="/actualites"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#7A2C96] transition hover:text-[#4B155F] sm:text-[14px]"
          >
            Voir toutes les actualités
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {newsCards.map((article, index) => (
            <Reveal key={article.title} delay={index * 80}>
            <Link
              to={`/actualites/${slugify(article.title)}-${article.id}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-raised"
            >
              <div className="relative h-48 shrink-0 overflow-hidden">
                {article.cover ? (
                  <img
                    src={article.cover}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-5 pb-4">
                <p className="text-[12px] font-semibold uppercase tracking-wide text-[#6B2189]">
                  {article.category}
                </p>
                <h3 className="mt-2 line-clamp-3 min-h-[70px] text-[18px] font-bold leading-[1.3] text-[#2A1238]">
                  {article.title}
                </h3>
                <p className="mt-3 flex items-center gap-2 text-[14px] text-ink-500">
                  <CalendarDays className="h-4 w-4" />
                  <time dateTime={article.publishedAt}>{formatDateShort(article.publishedAt)}</time>
                </p>
              </div>
              <footer className="border-t border-[#ECE7F0] px-5 py-3.5">
                <p className="line-clamp-2 min-h-[44px] text-[14px] leading-[22px] text-ink-600">
                  {article.summary}
                </p>
              </footer>
            </Link>
            </Reveal>
          ))}
        </div>
        {newsCards.length === 0 ? (
          <p className="mt-5 rounded-xl border border-dashed border-[#DCCCE4] bg-white p-5 text-[14px] leading-6 text-[#655A6E]">
            Les prochaines actualités validées par l’association seront publiées ici.
          </p>
        ) : null}
      </section>

      {/* Stats band */}
      <section className="relative overflow-hidden bg-[#681F7B] text-white">
        <svg
          className="pointer-events-none absolute -right-10 top-0 h-full w-[520px] opacity-[0.09]"
          viewBox="0 0 520 160"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <g fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round">
            <path d="M540 180C430 118 330 98 230 106" />
            <path d="M520 180C470 105 400 64 325 54" />
            <path d="M500 180C505 100 485 45 445 8" />
            <path d="M480 180C535 120 558 70 548 18" />
            <path d="M460 180C375 160 300 162 230 190" />
          </g>
        </svg>
        <Reveal className="relative mx-auto grid max-w-[988px] grid-cols-2 gap-x-4 gap-y-6 px-5 py-10 sm:grid-cols-4 lg:grid-cols-[220px_1fr_1fr_1fr_1fr] lg:items-center lg:gap-0 xl:max-w-[1128px]">
          <div className="col-span-2 flex items-center gap-4 sm:col-span-4 lg:col-span-1">
            <h2 className="text-[26px] font-extrabold leading-[31px] tracking-[-0.03em]">
              L’AFSHCI
              <br />
              en chiffres
            </h2>
            <span className="h-[56px] w-px bg-[#E2B34A]" />
          </div>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`flex items-center justify-center gap-3 px-2 py-1 ${
                  index > 0 ? "lg:border-l lg:border-white/15" : ""
                }`}
              >
                <Icon className="h-8 w-8 shrink-0 text-[#F1C45A]" strokeWidth={1.5} />
                <div>
                  <CountUp
                    value={stat.value}
                    className="text-[18px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[20px]"
                  />
                  <p className="mt-1.5 text-[12px] font-medium leading-[16px] text-white/85">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </Reveal>
        <p className="relative mx-auto max-w-[988px] px-5 pb-4 text-[11px] leading-5 text-white/75 xl:max-w-[1128px]">
          Chiffres non affichés tant qu’ils n’ont pas été confirmés par l’AFSHCI.
        </p>
      </section>

      {/* Member profiles */}
      <section className={`${narrowContainer} py-10`} aria-labelledby="talents-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#7A2C96]">Le réseau en lumière</p>
            <h2 id="talents-title" className="mt-1 text-[26px] font-extrabold tracking-[-0.03em] text-[#341342] sm:text-[30px]">Nos femmes, nos talents</h2>
          </div>
          <Link to="/membres" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A2C96] hover:underline">
            Annuaire des membres <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
          <p className="mt-4 text-[12px] font-medium text-[#75697D]">Noms et fonctions fictifs — exemples de maquette.</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Aïcha Bamba", role: "Directrice commerciale", company: "Lagune Bleue Hôtel", image: "/images/site/talent-new-1.jpg" },
              { name: "Clarisse N’Guessan", role: "Directrice communication", company: "Ivoire Événements", image: "/images/site/talent-new-2.jpg" },
              { name: "Mariam Ouattara", role: "Responsable formation", company: "École Hôtelière de Cocody", image: "/images/site/talent-new-3.jpg" },
              { name: "Aya Kouassi", role: "Revenue Manager", company: "Hôtel Les Jardins d’Abidjan", image: "/images/site/talent-new-4.jpg" },
            ].map((profile) => (
              <article key={profile.name} className="group overflow-hidden rounded-[16px] border border-[#E7DEE9] bg-white shadow-[0_16px_35px_-28px_rgba(43,11,59,0.45)]">
                <img
                  src={profile.image}
                  alt={`Portrait illustratif de ${profile.name}, profil fictif de la maquette AFSHCI`}
                  loading="lazy"
                  decoding="async"
                  className="h-[250px] w-full object-cover object-[50%_35%] transition duration-300 group-hover:scale-[1.02]"
                />
                <div className="p-4">
                  <h3 className="text-[17px] font-extrabold text-[#341342]">{profile.name}</h3>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#7A2C96]">{profile.role}</p>
                  <p className="mt-2 text-[12.5px] leading-5 text-[#75697D]">{profile.company}</p>
                </div>
              </article>
            ))}
          </div>
      </section>

      {/* Partners */}
      <section className={`${narrowContainer} py-12`}>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#7A2C96]">Ils nous accompagnent</p>
            <h2 className="mt-1 text-[26px] font-extrabold leading-[32px] tracking-[-0.03em] text-[#341342] sm:text-[28px]">
              Nos partenaires
            </h2>
          </div>
          <p className="hidden text-[12px] font-medium text-[#75697D] sm:block">Exemples de maquette</p>
        </div>
        <Reveal delay={100}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {[
              { name: "Hôtel Ivoire", mark: "HI", tone: "bg-[#5B0A75]" },
              { name: "Lagune Hotels", mark: "LH", tone: "bg-[#7A2C96]" },
              { name: "École Hôtelière Côte d’Ivoire", mark: "EH", tone: "bg-[#D9A62E]" },
              { name: "Tourisme Pro", mark: "TP", tone: "bg-[#4B0F5F]" },
              { name: "Banque Horizon", mark: "BH", tone: "bg-[#681F7B]" },
              { name: "Saveurs & Savoir", mark: "SS", tone: "bg-[#9B6B1F]" },
              { name: "Digital Hospitality", mark: "DH", tone: "bg-[#6B2189]" },
              { name: "Fondation Akwaba", mark: "FA", tone: "bg-[#B68635]" },
            ].map((partner) => (
              <article
                key={partner.name}
                className="flex min-h-[112px] flex-col items-center justify-center rounded-[12px] border border-[#E7DEE9] bg-white px-3 py-5 text-center shadow-[0_12px_30px_-24px_rgba(43,11,59,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_35px_-24px_rgba(43,11,59,0.38)]"
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-full text-[14px] font-extrabold text-white ${partner.tone}`}>
                  {partner.mark}
                </span>
                <h3 className="mt-3 max-w-[180px] text-[13.5px] font-bold leading-[19px] text-[#341342]">
                  {partner.name}
                </h3>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Newsletter */}
      <section className={`${narrowContainer} pb-10`}>
        <Reveal delay={80} className="flex flex-col gap-4 rounded-[10px] bg-[#F4EFF7] px-5 py-5 sm:px-6 lg:flex-row lg:items-center">
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#681F7B] text-white sm:flex">
            <Mail className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-[18px] font-extrabold tracking-[-0.02em] text-[#341342]">
              Restez informé(e) de nos actualités
            </h2>
            <p className="mt-1 text-[13px] leading-[19px] text-[#655A6E]">
              Inscrivez-vous par e-mail ou WhatsApp pour recevoir les actualités et les informations de l’association.
              Cette maquette ne transmet encore aucune coordonnée à un service d’envoi.
            </p>
          </div>
          {subscribed ? (
            <p role="status" className="flex w-full items-start gap-2 text-[14px] font-semibold leading-5 text-[#26784B] lg:w-[340px] lg:shrink-0">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              {channel === "email"
                ? "Formulaire de démonstration validé : aucune adresse e-mail n’a été transmise."
                : "Formulaire de démonstration validé : aucun numéro WhatsApp n’a été transmis."}
            </p>
          ) : (
            <form
              className="grid w-full shrink-0 gap-2 lg:w-[340px]"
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
              <div role="group" aria-label="Canal de réception" className="grid grid-cols-2 gap-1 rounded-[6px] bg-white/70 p-1">
                <button
                  type="button"
                  aria-pressed={channel === "email"}
                  onClick={() => {
                    setChannel("email");
                    setSubscribed(false);
                    setContactError("");
                  }}
                  className={`flex h-9 items-center justify-center gap-1.5 rounded-[4px] text-[13px] font-semibold transition ${
                    channel === "email" ? "bg-[#681F7B] text-white shadow-sm" : "text-[#655A6E] hover:bg-white"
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
                  className={`flex h-9 items-center justify-center gap-1.5 rounded-[4px] text-[13px] font-semibold transition ${
                    channel === "whatsapp" ? "bg-[#681F7B] text-white shadow-sm" : "text-[#655A6E] hover:bg-white"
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
                    className="h-11 w-full rounded-[4px] border border-[#E6DDEB] bg-white px-3 text-[14px] text-[#3E3148] outline-none placeholder:text-[#A497AE] focus:border-[#8A47A3] focus:ring-2 focus:ring-[#8A47A3]/15"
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
                    className="h-11 w-full rounded-[4px] border border-[#E6DDEB] bg-white px-3 text-[14px] text-[#3E3148] outline-none placeholder:text-[#A497AE] focus:border-[#8A47A3] focus:ring-2 focus:ring-[#8A47A3]/15"
                  />
                  <span className="mt-1 block text-[10.5px] leading-4 text-[#75697D]">
                    Format international avec l’indicatif du pays (ex. +225).
                  </span>
                </label>
              )}
              {contactError ? (
                <p role="alert" className="rounded-[4px] bg-red-50 px-2.5 py-2 text-[11px] leading-4 text-red-700">
                  {contactError}
                </p>
              ) : null}
              <label className="flex items-start gap-2 text-[11px] leading-4 text-[#655A6E]">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(event) => {
                    setConsent(event.target.checked);
                    setContactError("");
                  }}
                  className="mt-0.5 h-4 w-4 accent-[#6B2189]"
                />
                <span>
                  J’accepte de recevoir les communications de l’AFSHCI par {channel === "email" ? "e-mail" : "WhatsApp"}. Consultez la{" "}
                  <Link to="/politique-confidentialite" className="font-semibold text-[#6B2189] underline">
                    politique de confidentialité
                  </Link>.
                </span>
              </label>
              <button
                type="submit"
                className="h-11 w-full rounded-[4px] bg-[#681F7B] px-5 text-[14px] font-bold text-white transition hover:bg-[#50165F]"
              >
                S’inscrire par {channel === "email" ? "e-mail" : "WhatsApp"}
              </button>
            </form>
          )}
        </Reveal>
      </section>
    </div>
  );
}
