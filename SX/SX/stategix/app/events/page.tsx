"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Footer from "../../component/footer";
import Header from "../../component/header";

type EventItem = {
  title: string;
  tag: string;
  category: "Séminaire" | "Rendez-vous";
  dateLabel: string;
  sortDate: string;
  city: string;
  country: string;
  countryCode: string; // ISO 2-letter for flagcdn
  venue?: string;
  description: string;
  audience?: string[];
  registration?: string;
};

const upcomingEvents: EventItem[] = [
  {
    title: "L'Assistante de Direction 5 Étoiles : de l'Exécution au Co-Pilotage",
    tag: "Séminaire international",
    category: "Séminaire",
    dateLabel: "Du 07 au 09 octobre 2026",
    sortDate: "2026-10-07",
    city: "Douala",
    country: "Cameroun",
    countryCode: "cm",
    venue: "Hôtel Akwa Palace",
    description:
      "Séminaire international pour les assistantes et secrétaires de direction à l'aune de l'intelligence artificielle.",
    audience: ["Assistantes et secrétaires de direction", "Chefs de cabinets de patrons"],
  },
  {
    title: "La pratique du Crédit Management et la Gestion des Risques Financiers",
    tag: "Séminaire international de haute spécialisation",
    category: "Séminaire",
    dateLabel: "Du 28 au 30 octobre 2026",
    sortDate: "2026-10-28",
    city: "Douala",
    country: "Cameroun",
    countryCode: "cm",
    description:
      "« Les impayés tuent les entreprises. » Prévenir les impayés et le risque de crédit, optimiser le BFR, réduire le DSO, sécuriser les encaissements et améliorer le recouvrement.",
    audience: [
      "Directeurs Généraux",
      "CFO / Directeurs Financiers",
      "Crédit Managers",
      "Risk Managers",
      "Directeurs Juridiques et Commerciaux",
    ],
  },
  {
    title: "La pratique du Crédit Management et la Gestion des Risques Financiers",
    tag: "Séminaire international de haute spécialisation",
    category: "Séminaire",
    dateLabel: "Du 24 au 27 novembre 2026",
    sortDate: "2026-11-24",
    city: "Kigali",
    country: "Rwanda",
    countryCode: "rw",
    description:
      "Les leviers stratégiques de la performance globale : sécuriser le poste client, optimiser le DSO et le BFR, anticiper les signaux faibles de défaillance et renforcer le recouvrement.",
    audience: [
      "Directeurs Généraux",
      "CFO / Directeurs Financiers",
      "Crédit Managers",
      "Risk Managers",
      "Directeurs Juridiques et Commerciaux",
    ],
    registration: "Inscriptions du 15 août au 15 octobre 2026",
  },
  {
    title:
      "RP, RSE et e-réputation à l'ère de l'IA : comment construire et/ou reconstruire la confiance de votre organisation ?",
    tag: "Séminaire international",
    category: "Séminaire",
    dateLabel: "Décembre 2026",
    sortDate: "2026-12-01",
    city: "Cotonou",
    country: "Bénin",
    countryCode: "bj",
    description:
      "Séminaire à l'attention des chefs Cellcom, des responsables des relations publiques, de la RSE et de la communication institutionnelle.",
    audience: [
      "Chefs Cellcom",
      "Responsables Relations Publiques",
      "Responsables RSE et communication institutionnelle",
    ],
    registration: "Inscription au plus tard le 30 octobre 2026",
  },
  {
    title: "Haute Gouvernance & Performance Stratégique",
    tag: "Rendez-vous international",
    category: "Rendez-vous",
    dateLabel: "Mars 2027",
    sortDate: "2027-03-01",
    city: "Casablanca",
    country: "Maroc",
    countryCode: "ma",
    description:
      "Rendez-vous stratégique de l'agenda international 2026/2027 de STRATÉGIX AFRICA.",
  },
  {
    title:
      "L'agilité décisionnelle face aux incertitudes globales : maîtriser les risques & piloter la performance",
    tag: "Rendez-vous international",
    category: "Rendez-vous",
    dateLabel: "Juin 2027",
    sortDate: "2027-06-01",
    city: "Kuala Lumpur",
    country: "Malaisie",
    countryCode: "my",
    description:
      "Rendez-vous stratégique de l'agenda international 2026/2027 de STRATÉGIX AFRICA.",
  },
  {
    title:
      "Intelligence artificielle en entreprise : maîtriser les enjeux juridiques, la conformité et la sécurité des données",
    tag: "Rendez-vous international",
    category: "Rendez-vous",
    dateLabel: "Juillet 2027",
    sortDate: "2027-07-01",
    city: "Bruxelles",
    country: "Belgique",
    countryCode: "be",
    description:
      "Rendez-vous stratégique de l'agenda international 2026/2027 de STRATÉGIX AFRICA.",
  },
];

/* ---------- Helpers ---------- */

function getYear(date: string) {
  return date.slice(0, 4);
}

function getDateParts(dateLabel: string, sortDate: string) {
  // Try to extract "DD" and "MMM" from "Du 07 au 09 octobre 2026"
  const match = dateLabel.match(/(\d{2})\s+(?:au\s+\d{2}\s+)?([a-zéû]+)/i);
  if (match) {
    const day = match[1];
    const month = match[2].slice(0, 4);
    return { day, month: month.charAt(0).toUpperCase() + month.slice(1) };
  }
  // Fallback: use month only from sortDate
  const d = new Date(sortDate);
  const months = ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"];
  return { day: "", month: months[d.getMonth()] };
}

/* ---------- Filter buttons ---------- */

function Filters({
  active,
  onChange,
  counts,
}: {
  active: string;
  onChange: (v: string) => void;
  counts: Record<string, number>;
}) {
  const filters = [
    { key: "all", label: "Tous les événements" },
    { key: "Séminaire", label: "Séminaires" },
    { key: "Rendez-vous", label: "Rendez-vous stratégiques" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((f) => {
        const isActive = active === f.key;
        return (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-bold transition ${
              isActive
                ? "border-[#061a34] bg-[#061a34] text-white"
                : "border-[#e6e1d6] bg-white text-[#3a4452] hover:border-[#f1c9ce] hover:bg-[#fbeaec] hover:text-[#d32f3c]"
            }`}
          >
            {f.label}
            <span
              className={`text-[11px] font-extrabold ${
                isActive ? "text-[#f5a3ac]" : "text-[#d32f3c]"
              }`}
            >
              {counts[f.key] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Event card ---------- */

function EventCard({ event }: { event: EventItem }) {
  const { day, month } = getDateParts(event.dateLabel, event.sortDate);

  return (
    <li className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#ece6d8] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d32f3c]/30 hover:shadow-[0_24px_48px_-24px_rgba(211,47,60,0.25)]">
      {/* Header: date badge + tag */}
      <div className="flex items-start gap-4 border-b border-[#ece6d8] p-6">
        <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-[#f1c9ce] bg-[#fbeaec] px-4 py-3 text-center">
          {day && (
            <span className="font-serif text-[26px] leading-none text-[#d32f3c]">{day}</span>
          )}
          <span
            className={`text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#d32f3c] ${
              day ? "mt-1" : ""
            }`}
          >
            {month}
          </span>
          <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#3a4452]">
            {getYear(event.sortDate)}
          </span>
        </div>

        <div className="flex-1">
          <span className="inline-block rounded-full bg-[#061a34] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white">
            {event.category}
          </span>
          <p className="mt-2 text-[12px] font-semibold text-[#57616f]">{event.tag}</p>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[16px] font-bold leading-snug text-[#061a34] sm:text-[17px]">
          {event.title}
        </h3>

        {/* Location */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#3a4452]">
          <span className="inline-flex items-center gap-2">
            <span className="relative h-4 w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10">
              <Image
                src={`https://flagcdn.com/w40/${event.countryCode}.png`}
                alt={`Drapeau ${event.country}`}
                width={40}
                height={27}
                className="h-full w-full object-cover"
                unoptimized
              />
            </span>
            <span className="font-semibold text-[#061a34]">{event.city}</span>
            <span className="text-[#8b94a1]">·</span>
            <span>{event.country}</span>
          </span>
        </div>

        {event.venue && (
          <p className="mt-2 inline-flex items-center gap-2 text-[13px] text-[#57616f]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#d32f3c]">
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {event.venue}
          </p>
        )}

        <p className="mt-4 text-[14px] leading-relaxed text-[#3a4452]">
          {event.description}
        </p>

        {event.audience && event.audience.length > 0 && (
          <div className="mt-5 rounded-2xl border border-[#ece6d8] bg-[#faf7f1] p-4">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#d32f3c]">
              Public cible
            </p>
            <ul className="mt-3 space-y-1.5 text-[13px] text-[#2a3444]">
              {event.audience.map((a, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    aria-hidden
                    className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d32f3c]"
                  />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto pt-5">
          {event.registration && (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#fbeaec] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#d32f3c]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              {event.registration}
            </p>
          )}

          <a
            href={`/contact?event=${encodeURIComponent(event.title)}`}
            className="inline-flex items-center gap-2 text-[13px] font-bold text-[#d32f3c] transition hover:text-[#b3262f]"
          >
            S&apos;inscrire ou en savoir plus
            <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </li>
  );
}

/* ---------- Page ---------- */

export default function EvenementsPage() {
  const [filter, setFilter] = useState("all");

  const sorted = useMemo(
    () => [...upcomingEvents].sort((a, b) => a.sortDate.localeCompare(b.sortDate)),
    []
  );

  const filtered = useMemo(
    () => (filter === "all" ? sorted : sorted.filter((e) => e.category === filter)),
    [filter, sorted]
  );

  const grouped = useMemo(() => {
    const map = new Map<string, EventItem[]>();
    filtered.forEach((e) => {
      const y = getYear(e.sortDate);
      if (!map.has(y)) map.set(y, []);
      map.get(y)!.push(e);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const counts = {
    all: upcomingEvents.length,
    "Séminaire": upcomingEvents.filter((e) => e.category === "Séminaire").length,
    "Rendez-vous": upcomingEvents.filter((e) => e.category === "Rendez-vous").length,
  };

  const countriesCount = new Set(upcomingEvents.map((e) => e.country)).size;

  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#061a34] py-12 sm:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(700px_400px_at_90%_10%,rgba(211,47,60,0.25),transparent_60%)]" />

          <div className="container-site relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f5a3ac]" />
              Agenda 2026 – 2027
            </span>

            <h1 className="mt-5 max-w-[16ch] font-serif text-[38px] leading-[1.05] text-white sm:text-[54px]">
              Nos prochains événements
            </h1>

            <p className="mt-5 max-w-[54ch] text-[16px] leading-relaxed text-white/80">
              Séminaires internationaux et rendez-vous stratégiques de STRATÉGIX AFRICA,
              en Afrique et dans les grands hubs internationaux.
            </p>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                [String(counts.all), "Événements"],
                [String(countriesCount), "Pays"],
                ["2", "Années"],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-serif text-[28px] leading-none text-[#f5a3ac]">{num}</p>
                  <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/70">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FILTERS + LIST */}
        <section className="border-b border-[#ece6d8] bg-[#faf7f1]">
          <div className="container-site py-6">
            <Filters active={filter} onChange={setFilter} counts={counts} />
          </div>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <div className="container-site">
            {grouped.length === 0 ? (
              <p className="py-20 text-center text-[15px] text-[#57616f]">
                Aucun événement pour ce filtre.
              </p>
            ) : (
              <div className="space-y-14">
                {grouped.map(([year, events]) => (
                  <div key={year}>
                    <div className="mb-8 flex items-end justify-between gap-4 border-b border-[#ece6d8] pb-4">
                      <h2 className="font-serif text-[32px] leading-none text-[#061a34] sm:text-[42px]">
                        {year}
                      </h2>
                      <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#57616f]">
                        {events.length} événement{events.length > 1 ? "s" : ""}
                      </span>
                    </div>

                    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {events.map((event) => (
                        <EventCard
                          key={`${event.title}-${event.sortDate}-${event.city}`}
                          event={event}
                        />
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="relative isolate overflow-hidden bg-[#061a34] py-14 sm:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(700px_400px_at_15%_10%,rgba(211,47,60,0.25),transparent_60%)]" />
          <div className="container-site relative mx-auto max-w-[680px] text-center">
            <h2 className="font-serif text-[26px] leading-snug text-white sm:text-[32px]">
              Vous souhaitez organiser une session sur mesure ?
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75">
              Nos équipes conçoivent des séminaires intra-entreprises dans toute l&apos;Afrique
              et à l&apos;international, adaptés à vos enjeux.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#d32f3c] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#d32f3c]/20 transition hover:bg-[#b3262f]"
              >
                Nous contacter
              </a>
              <a
                href="/formations"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10"
              >
                Voir les formations
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}