"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Footer from "../../component/footer";
import Header from "../../component/header";
import { useLanguage } from "@/component/language-provider";

/* ================= DATA =================
 * Pour ajouter une publication, ajoutez un objet dans `publications`.
 * - type : "professionnel" (tribune, note, étude de cas) ou "scientifique" (article de revue, communication)
 * - url  : lien externe vers l'article, ou chemin d'un PDF placé dans /public/publications/
 */

type PublicationType = "professionnel" | "scientifique";

type Publication = {
  title: string;
  type: PublicationType;
  authors: string;
  date: string; // AAAA-MM-JJ
  source?: string; // revue, média, conférence…
  summary: string;
  url?: string;
  tags?: string[];
};

const publications: Publication[] = [];

/* ================= UI ================= */

const FILTERS: { key: "all" | PublicationType; fr: string; en: string }[] = [
  { key: "all", fr: "Toutes", en: "All" },
  { key: "professionnel", fr: "Articles professionnels", en: "Professional articles" },
  { key: "scientifique", fr: "Articles scientifiques", en: "Scientific papers" },
];

function formatDate(iso: string, lang: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR", { year: "numeric", month: "long" });
}

function PublicationCard({ pub, lang }: { pub: Publication; lang: string }) {
  const typeLabel =
    pub.type === "scientifique"
      ? lang === "en" ? "Scientific" : "Scientifique"
      : lang === "en" ? "Professional" : "Professionnel";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#ece6d8] bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] ${
            pub.type === "scientifique" ? "bg-[#e8f0f7] text-[#0b446d]" : "bg-[#fbeaec] text-[#d32f3c]"
          }`}
        >
          {typeLabel}
        </span>
        <span className="text-[12px] font-semibold text-[#57616f]">{formatDate(pub.date, lang)}</span>
      </div>

      <h3 className="mt-4 font-serif text-[21px] leading-snug text-[#061a34]">{pub.title}</h3>
      <p className="mt-2 text-[13px] font-semibold text-[#0b446d]">
        {pub.authors}
        {pub.source ? <span className="font-normal text-[#57616f]"> — {pub.source}</span> : null}
      </p>
      <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[#3a4452]">{pub.summary}</p>

      {pub.tags && pub.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {pub.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-[#faf7f1] px-2 py-1 text-[11px] font-semibold text-[#57616f]">
              {tag}
            </span>
          ))}
        </div>
      )}

      {pub.url && (
        <a
          href={pub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#d32f3c] hover:underline"
        >
          {lang === "en" ? "Read the article" : "Lire l'article"} →
        </a>
      )}
    </article>
  );
}

export default function PublicationsPage() {
  const { language } = useLanguage();
  const en = language === "en";
  const [filter, setFilter] = useState<"all" | PublicationType>("all");

  const sorted = useMemo(() => [...publications].sort((a, b) => b.date.localeCompare(a.date)), []);
  const filtered = filter === "all" ? sorted : sorted.filter((p) => p.type === filter);

  const count = (key: "all" | PublicationType) =>
    key === "all" ? publications.length : publications.filter((p) => p.type === key).length;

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
              {en ? "Thought leadership" : "Réflexion & expertise"}
            </span>
            <h1 className="mt-5 max-w-[18ch] font-serif text-[38px] leading-[1.05] text-white sm:text-[54px]">
              {en ? "Publications" : "Nos publications"}
            </h1>
            <p className="mt-5 max-w-[58ch] text-[16px] leading-relaxed text-white/80">
              {en
                ? "Professional articles and scientific papers by STRATÉGIX AFRICA experts on strategy, management, finance, CSR and digital transformation in Africa."
                : "Articles professionnels et scientifiques des experts de STRATÉGIX AFRICA sur la stratégie, le management, la finance, la RSE et la transformation digitale en Afrique."}
            </p>
          </div>
        </section>

        {/* FILTERS */}
        <section className="border-b border-[#ece6d8] bg-[#faf7f1]">
          <div className="container-site flex flex-wrap gap-2 py-6">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={filter === f.key}
                className={`rounded-full border px-4 py-2 text-[13px] font-bold transition ${
                  filter === f.key
                    ? "border-[#061a34] bg-[#061a34] text-white"
                    : "border-[#ece6d8] bg-white text-[#0b446d] hover:border-[#0b446d]"
                }`}
              >
                {en ? f.en : f.fr} <span className="opacity-60">({count(f.key)})</span>
              </button>
            ))}
          </div>
        </section>

        {/* LIST */}
        <section className="bg-white py-12 sm:py-14">
          <div className="container-site">
            {filtered.length === 0 ? (
              <div className="mx-auto max-w-xl py-16 text-center">
                <p className="font-serif text-[26px] text-[#061a34]">
                  {en ? "First publications coming soon" : "Premières publications bientôt en ligne"}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#57616f]">
                  {en
                    ? "Our experts' articles will be published here. Would you like to collaborate on a publication?"
                    : "Les articles de nos experts seront publiés ici. Vous souhaitez collaborer à une publication ?"}
                </p>
                <Link href="/#contact" className="btn-primary mt-6 inline-flex">
                  {en ? "Contact us" : "Nous contacter"}
                </Link>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((pub) => (
                  <PublicationCard key={`${pub.title}-${pub.date}`} pub={pub} lang={language} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
