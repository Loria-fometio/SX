"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Footer from "../../component/footer";
import Header from "../../component/header";

type BusinessUnit = {
  slug: string;
  number: string;
  name: string;
  banner: string;
  intro: string;
  stat: { value: string; label: string };
  sdgs: number[];
  domains: string[];
  quote: string;
};

const SDG_COLORS: Record<number, string> = {
  1: "#E5243B", 2: "#DDA63A", 3: "#4C9F38", 4: "#C5192D",
  5: "#FF3A21", 6: "#26BDE2", 7: "#FCC30B", 8: "#A21942",
  9: "#FD6925", 10: "#DD1367", 11: "#FD9D24", 12: "#BF8B2E",
  13: "#3F7E44", 14: "#0A97D9", 15: "#56C02B", 16: "#00689D",
  17: "#19486A",
};

const SDG_NAMES: Record<number, string> = {
  1: "Pas de pauvreté",
  2: "Faim zéro",
  3: "Bonne santé et bien-être",
  4: "Éducation de qualité",
  5: "Égalité entre les sexes",
  6: "Eau propre et assainissement",
  7: "Énergie propre et d'un coût abordable",
  8: "Travail décent et croissance économique",
  9: "Industrie, innovation et infrastructure",
  10: "Inégalités réduites",
  11: "Villes et communautés durables",
  12: "Consommation et production responsables",
  13: "Mesures relatives à la lutte contre les changements climatiques",
  14: "Vie aquatique",
  15: "Vie terrestre",
  16: "Paix, justice et institutions efficaces",
  17: "Partenariats pour la réalisation des objectifs",
};

/* ================= SVG ICONS ================= */

function ConsultingIcon({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="6" y="14" width="36" height="24" rx="2" />
      <path d="M17 14V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5" />
      <path d="M14 26h20" />
      <circle cx="24" cy="26" r="3" />
      <path d="M24 29v6" />
    </svg>
  );
}

function VoyagesIcon({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M40 14L26 40l-4-14-14-4L40 14z" />
      <path d="M22 26l8-8" />
    </svg>
  );
}

function CreancesIcon({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M24 4l16 6v10c0 10-6.5 18.5-16 24-9.5-5.5-16-14-16-24V10l16-6z" />
      <path d="M17 24l5 5 10-10" />
    </svg>
  );
}

function TechIcon({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="16" y="16" width="16" height="16" rx="2" />
      <path d="M10 20h6M10 28h6M32 20h6M32 28h6" />
      <path d="M20 10v6M28 10v6M20 32v6M28 32v6" />
      <circle cx="24" cy="24" r="2" />
    </svg>
  );
}

function RseIcon({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M10 34V20l6-4 6 4v14" />
      <path d="M22 34V16l8-6 8 6v18" />
      <path d="M6 38h36" />
      <path d="M14 26h4M28 22h4M28 28h4" />
    </svg>
  );
}

const ICONS: Record<string, (props: { className?: string }) => React.ReactElement> = {
  "consulting-training": ConsultingIcon,
  "sav-voyages": VoyagesIcon,
  "creances": CreancesIcon,
  "rp-rse-communication": RseIcon,
  "high-tech-illico": TechIcon,
};

/* ================= DATA ================= */

const businessUnits: BusinessUnit[] = [
  {
    slug: "consulting-training",
    number: "01",
    name: "Consulting & Training",
    banner: "/images/business-units/banner-consulting.jpg",
    intro:
      "Le socle historique du Cabinet. Conseil stratégique, études d'entreprises, audits opérationnels, coaching exécutif et formations sur mesure — pour accompagner les dirigeants et les organisations à chaque étape de leur développement.",
    stat: { value: "150+", label: "Missions réalisées" },
    sdgs: [4, 8, 9],
    domains: [
      "Conseil stratégique et accompagnement des dirigeants",
      "Études d'entreprises et diagnostics organisationnels",
      "Audits stratégiques et opérationnels",
      "Coaching exécutif individuel et collectif",
      "Formations, ateliers et séminaires thématiques",
    ],
    quote: "Donner aux organisations les clés d'une performance pensée, mesurée et durable.",
  },
  {
    slug: "sav-voyages",
    number: "02",
    name: "SAV Voyages",
    banner: "/images/business-units/banner-voyages.jpg",
    intro:
      "Billetterie aérienne, location d'espaces meublés et organisation de voyages d'affaires. Un service de mobilité fiable, aligné sur les standards internationaux, pour les entreprises comme pour les particuliers.",
    stat: { value: "40+", label: "Destinations desservies" },
    sdgs: [8, 11, 17],
    domains: [
      "Billetterie aérienne nationale et internationale",
      "Location d'espaces meublés courte et moyenne durée",
      "Organisation de voyages d'affaires et de missions",
      "Conception de séjours et circuits touristiques",
      "Appui logistique aux déplacements institutionnels",
    ],
    quote: "Faire du voyage un levier de performance, de confort et de découverte du continent.",
  },
  {
    slug: "creances",
    number: "03",
    name: "STRATEGIX Créances",
    banner: "/images/business-units/banner-creances.jpg",
    intro:
      "Sécuriser la trésorerie et les encours clients. Politiques de credit management, notation du risque, recouvrement amiable et précontentieux — de la prévention jusqu'au paiement effectif.",
    stat: { value: "2M+", label: "FCFA recouvrés" },
    sdgs: [8, 16, 17],
    domains: [
      "Politiques de credit management",
      "Analyse et notation du risque client",
      "Recouvrement amiable et précontentieux",
      "Négociation d'échéanciers et suivi des débiteurs",
      "Formation des équipes financières et commerciales",
    ],
    quote: "Sécuriser la créance, préserver la relation, renforcer la trésorerie.",
  },
  {
    slug: "rp-rse-communication",
    number: "04",
    name: "RP/RSE & Communication Institutionnelle",
    banner: "/images/business-units/banner-rse.jpg",
    intro:
      "Ancrer durablement les organisations dans leur environnement. Stratégies RSE, relations publiques, communication institutionnelle et gestion de crise — pour une performance responsable et reconnue.",
    stat: { value: "30+", label: "Événements orchestrés" },
    sdgs: [11, 13, 16, 17],
    domains: [
      "Stratégies et diagnostics RSE",
      "Ancrage territorial des institutions et collectivités",
      "Relations publiques et gestion de la réputation",
      "Communication institutionnelle et communication de crise",
      "Événements à forte portée symbolique",
    ],
    quote: "Ancrer durablement les organisations dans leur environnement, avec responsabilité et confiance.",
  },
  {
    slug: "high-tech-illico",
    number: "05",
    name: "STRATEGIX-Tech & Illico",
    banner: "/images/business-units/banner-tech.jpg",
    intro:
      "L'innovation au service de la performance. Diagnostic digital, outils de gestion et d'automatisation, solutions déployables rapidement et adaptées aux réalités africaines — finance, santé, agriculture, secteur public.",
    stat: { value: "15+", label: "Solutions déployées" },
    sdgs: [8, 9, 17],
    domains: [
      "Diagnostic et accompagnement de la transformation digitale",
      "Solutions technologiques sur mesure",
      "Outils de gestion, de pilotage et d'automatisation",
      "Déploiement rapide à fort impact (Illico)",
      "Veille et innovation appliquées au contexte africain",
    ],
    quote: "Mettre la technologie au service concret de la performance et du développement africain.",
  },
];

/* ================= REUSABLE ================= */

function SdgBadge({ number, size = 32 }: { number: number; size?: number }) {
  const color = SDG_COLORS[number] ?? "#061a34";
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-md font-extrabold text-white shadow-sm ring-1 ring-black/5"
      style={{ width: size, height: size, backgroundColor: color, fontSize: size * 0.42 }}
      title={`ODD ${number} — ${SDG_NAMES[number] ?? ""}`}
      aria-label={`ODD ${number} : ${SDG_NAMES[number] ?? ""}`}
    >
      {number}
    </span>
  );
}

function SdgRow({ numbers, showLabels = false }: { numbers: number[]; showLabels?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {numbers.map((n) => (
        <div key={n} className="flex items-center gap-2">
          <SdgBadge number={n} size={32} />
          {showLabels && (
            <span className="text-[12.5px] font-medium text-[#3a4452]">{SDG_NAMES[n]}</span>
          )}
        </div>
      ))}
    </div>
  );
}

function UnitIcon({
  slug,
  number,
  size = 64,
  variant = "light",
}: {
  slug: string;
  number: string;
  size?: number;
  variant?: "light" | "dark" | "soft";
}) {
  const Icon = ICONS[slug] ?? ConsultingIcon;

  const styles =
    variant === "dark"
      ? "bg-[#061a34] text-white border-white/10"
      : variant === "soft"
        ? "bg-[#fbeaec] text-[#d32f3c] border-[#f1c9ce]"
        : "bg-white text-[#d32f3c] border-[#ece6d8]";

  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border shadow-sm ${styles}`}
      style={{ width: size, height: size }}
      aria-label={`Business Unit ${number}`}
    >
      <span className="absolute top-1.5 left-2 text-[10px] font-extrabold leading-none opacity-60">
        {number}
      </span>
      <span
        className="flex items-center justify-center"
        style={{ width: size * 0.55, height: size * 0.55 }}
      >
        <Icon className="h-full w-full" />
      </span>
    </span>
  );
}

function UnitBanner({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children: React.ReactNode;
}) {
  const [error, setError] = useState(false);

  return (
    <div className="relative h-[180px] w-full overflow-hidden bg-[#061a34] sm:h-[220px]">
      {!error ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover opacity-90"
          onError={() => setError(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#061a34] via-[#1b3152] to-[#061a34]" />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(6,26,52,0.92) 0%, rgba(6,26,52,0.65) 60%, rgba(6,26,52,0.35) 100%)",
        }}
      />
      {children}
    </div>
  );
}

/* ================= LOGOS SHOWCASE ================= */

function LogosShowcase() {
  return (
    <section className="border-b border-[#ece6d8] bg-white py-14 sm:py-16">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f1c9ce] bg-[#fbeaec] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#d32f3c]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d32f3c]" />
            Nos entités
          </span>
          <h2 className="mt-4 font-serif text-[26px] leading-tight text-[#061a34] sm:text-[32px]">
            Cinq Business Units, une même exigence
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#3a4452]">
            Chaque unité porte son identité et son expertise propre, au service d&apos;une
            vision commune du développement africain.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
          {businessUnits.map((unit) => (
            <a
              key={unit.slug}
              href={`#${unit.slug}`}
              className="group flex flex-col items-center gap-4 rounded-2xl border border-[#ece6d8] bg-white p-6 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d32f3c]/30 hover:shadow-[0_20px_40px_-20px_rgba(211,47,60,0.25)]"
            >
              <div className="transition duration-500 group-hover:scale-105">
                <UnitIcon slug={unit.slug} number={unit.number} size={88} variant="soft" />
              </div>

              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#d32f3c]">
                  {unit.number}
                </p>
                <p className="mt-1 text-[13px] font-bold leading-snug text-[#061a34]">
                  {unit.name}
                </p>
              </div>

              <div className="mt-1 flex items-center gap-1">
                {unit.sdgs.slice(0, 3).map((n) => (
                  <span
                    key={n}
                    className="flex h-4 w-4 items-center justify-center rounded-[3px] text-[9px] font-extrabold text-white ring-1 ring-black/5"
                    style={{ backgroundColor: SDG_COLORS[n] }}
                    title={`ODD ${n}`}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center text-[14px] italic leading-relaxed text-[#57616f]">
          « La stratégie, c&apos;est Stratégix. »
        </p>
      </div>
    </section>
  );
}

/* ================= STICKY NAV ================= */

function UnitNav() {
  const [active, setActive] = useState<string>(businessUnits[0].slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    businessUnits.forEach((u) => {
      const el = document.getElementById(u.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-0 z-30 border-b border-[#ece6d8] bg-white/85 backdrop-blur">
      <div className="container-site flex items-center gap-1 overflow-x-auto py-3 sm:gap-2">
        {businessUnits.map((u) => {
          const isActive = active === u.slug;
          const Icon = ICONS[u.slug] ?? ConsultingIcon;
          return (
            <a
              key={u.slug}
              href={`#${u.slug}`}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                isActive
                  ? "bg-[#061a34] text-white"
                  : "text-[#3a4452] hover:bg-[#fbeaec] hover:text-[#d32f3c]"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center ${
                  isActive ? "text-[#f5a3ac]" : "text-[#d32f3c]"
                }`}
              >
                <Icon className="h-full w-full" />
              </span>
              <span
                className={`text-[11px] font-extrabold ${
                  isActive ? "text-[#f5a3ac]" : "text-[#d32f3c]"
                }`}
              >
                {u.number}
              </span>
              <span className="whitespace-nowrap">{u.name}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

/* ================= UNIT SECTION ================= */

function BusinessUnitSection({ unit, alt }: { unit: BusinessUnit; alt: boolean }) {
  return (
    <section
      id={unit.slug}
      className={`scroll-mt-24 border-b border-[#ece6d8] ${
        alt ? "bg-[#f7f3ea]" : "bg-white"
      }`}
    >
      <UnitBanner src={unit.banner} alt={`Illustration — ${unit.name}`}>
        <div className="container-site relative flex h-full flex-col justify-center pb-2">
          <div className="flex items-center gap-5">
            <UnitIcon slug={unit.slug} number={unit.number} size={68} variant="light" />
            <div className="flex-1">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#f5a3ac]">
                Business Unit · {unit.number}
              </p>
              <h2 className="mt-1 font-serif text-[26px] leading-tight text-white sm:text-[34px]">
                {unit.name}
              </h2>
            </div>
            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              {unit.sdgs.map((n) => (
                <SdgBadge key={n} number={n} size={34} />
              ))}
            </div>
          </div>
        </div>
      </UnitBanner>

      <div className="container-site py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div>
            <p className="text-[17px] leading-relaxed text-[#2a3444]">{unit.intro}</p>

            <div className="mt-8 flex items-center gap-5 rounded-2xl border border-[#e6e1d6] bg-white px-6 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <p className="font-serif text-[42px] leading-none text-[#d32f3c]">
                {unit.stat.value}
              </p>
              <span className="h-10 w-px bg-[#ece6d8]" />
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#3a4452]">
                {unit.stat.label}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-[#e6e1d6] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#d32f3c]">
                Objectifs de développement durable
              </p>
              <div className="mt-4">
                <SdgRow numbers={unit.sdgs} showLabels />
              </div>
            </div>

            <blockquote className="mt-8 rounded-2xl border-l-4 border-[#d32f3c] bg-[#fbeaec]/60 px-6 py-5">
              <p className="font-serif text-xl italic leading-snug text-[#061a34]">
                « {unit.quote} »
              </p>
            </blockquote>

            <div className="mt-8">
              <a
                href={`/contact?unit=${unit.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#d32f3c] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#d32f3c]/20 transition hover:bg-[#b3262f]"
              >
                Discuter de ce service
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-[#e6e1d6] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#d32f3c]">
                Domaines d&apos;intervention
              </p>
              <ul className="mt-4 divide-y divide-[#ece6d8]">
                {unit.domains.map((d, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 py-3 text-[14.5px] leading-snug text-[#2a3444]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d32f3c]"
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */

export default function BusinessUnitsPage() {
  const allSdgs = Array.from(new Set(businessUnits.flatMap((u) => u.sdgs))).sort(
    (a, b) => a - b
  );

  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        {/* HERO */}
<section className="relative isolate overflow-hidden bg-[#061a34] py-10 sm:py-14">
  <div className="absolute inset-0 bg-[radial-gradient(700px_400px_at_90%_10%,rgba(211,47,60,0.25),transparent_60%)]" />

  <div className="container-site relative z-10">
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-[#f5a3ac]" />
      Cabinet panafricain de conseil et d&apos;ingénierie
    </span>

    <h1 className="mt-5 max-w-[14ch] font-serif text-[38px] leading-[1.05] text-white sm:text-[52px]">
      Nos Business Units
    </h1>

    <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-white/80">
      Cinq unités complémentaires pour accompagner entreprises, institutions et collectivités
      dans leur performance, leur pérennité financière et leur ancrage sociétal.
    </p>

    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
      <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/70">
        Alignement ODD
      </span>
      <div className="flex flex-wrap items-center gap-2">
        {allSdgs.map((n) => (
          <SdgBadge key={n} number={n} size={28} />
        ))}
      </div>
    </div>
  </div>
</section>

        {/* LOGOS SHOWCASE */}
        <LogosShowcase />

        {/* STICKY NAV */}
        <UnitNav />

        {/* UNITS */}
        {businessUnits.map((unit, index) => (
          <BusinessUnitSection key={unit.slug} unit={unit} alt={index % 2 === 1} />
        ))}

        {/* CLOSING */}
        <section className="relative isolate overflow-hidden bg-[#061a34] py-16">
          <div className="absolute inset-0 bg-[radial-gradient(700px_400px_at_15%_10%,rgba(211,47,60,0.25),transparent_60%)]" />
          <div className="container-site relative mx-auto max-w-[680px] text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f5a3ac]" />
              Une offre intégrée
            </span>
            <blockquote className="mt-6 font-serif text-[24px] leading-snug text-white sm:text-[30px]">
              « Conjuguer exigence du conseil, sens pratique de l&apos;exécution et engagement pour un développement
              africain durable et partagé. »
            </blockquote>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75">
              Un partenaire global sur toute la chaîne de valeur stratégique, opérationnelle, financière,
              technologique et institutionnelle.
            </p>
            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#d32f3c] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#d32f3c]/20 transition hover:bg-[#b3262f]"
              >
                Nous contacter
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}