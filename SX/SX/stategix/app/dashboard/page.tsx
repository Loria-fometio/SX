"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { TransitionScore } from "@/lib/transition-score";

type DashboardData = {
  user: { name: string };
  profile: {
    diagnostic_score?: number | null;
    diagnostic_level?: string | null;
    diagnostic_date?: string | null;
  };
  transitionDiagnostic: (TransitionScore & { submitted_at: string }) | null;
  formations: {
    id: number;
    title: string;
    description: string;
    duration: string;
    level: string;
    image_url: string;
    progress_status: string;
  }[];
  coaching: { id: number; title: string; coach: string; description: string }[];
  messages: { id: number; content: string; created_at: string }[];
};

type DashboardState =
  | { status: "loading" }
  | { status: "unauthenticated" }
  | { status: "error"; message: string }
  | { status: "ready"; data: DashboardData };

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date indisponible"
    : new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(date);
}

function LoadingDashboard() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="container-site animate-pulse space-y-6">
        <div className="h-10 w-72 rounded-lg bg-slate-200" />
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="h-64 rounded-3xl bg-slate-200" />
          <div className="h-64 rounded-3xl bg-slate-200" />
        </div>
        <div className="h-72 rounded-3xl bg-slate-200" />
      </div>
    </main>
  );
}

export default function DashboardPage() {
  const [state, setState] = useState<DashboardState>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const response = await fetch("/api/user/dashboard");
        if (!active) return;
        if (response.status === 401) {
          setState({ status: "unauthenticated" });
          return;
        }
        if (!response.ok) {
          setState({ status: "error", message: "Impossible de charger votre espace client pour le moment." });
          return;
        }
        const data = await response.json() as DashboardData;
        if (active) setState({ status: "ready", data });
      } catch {
        if (active) {
          setState({ status: "error", message: "Vérifiez votre connexion puis réessayez." });
        }
      }
    }

    void loadDashboard();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (state.status === "loading") return <LoadingDashboard />;

  if (state.status === "unauthenticated") {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-16">
        <section className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 sm:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#d32f3c]">Espace client</p>
          <h1 className="mt-4 font-serif text-3xl font-bold text-[#061a34]">Votre parcours vous attend.</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">Connectez-vous pour retrouver votre diagnostic, vos recommandations et les messages de votre conseiller.</p>
          <Link href="/connexion" className="reference-button reference-button-red mt-7">Se connecter</Link>
        </section>
      </main>
    );
  }

  if (state.status === "error") {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-16">
        <section role="alert" className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 sm:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#d32f3c]">Espace client</p>
          <h1 className="mt-4 font-serif text-3xl font-bold text-[#061a34]">Chargement interrompu</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">{state.message}</p>
          <button type="button" onClick={() => { setState({ status: "loading" }); setReloadKey((key) => key + 1); }} className="reference-button reference-button-red mt-7">
            Réessayer
          </button>
        </section>
      </main>
    );
  }

  const { data } = state;
  const transitionDiagnostic = data.transitionDiagnostic;
  const diagnosticScore = data.profile.diagnostic_score;

  return (
    <main className="min-h-screen bg-[#f6f7f9] pb-16">
      <div className="bg-[#061a34] text-white">
        <div className="container-site flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:py-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3ced0]">Espace personnel</p>
            <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Bonjour, {data.user.name}.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">Retrouvez ici vos diagnostics, votre progression et les prochaines étapes de votre parcours.</p>
          </div>
          <Link href="/diagnostic" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#d32f3c] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#b8202d]">
            {transitionDiagnostic ? "Repasser le diagnostic" : "Commencer le diagnostic"}
          </Link>
        </div>
      </div>

      <div className="container-site">
        <section aria-label="Résumé du parcours" className="grid gap-4 py-7 sm:grid-cols-3">
          <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Indice de transition</p>
            <p className="mt-2 text-2xl font-extrabold text-[#061a34]">{transitionDiagnostic ? `${transitionDiagnostic.total}/100` : "À démarrer"}</p>
            <p className="mt-1 text-sm text-slate-500">{transitionDiagnostic?.label ?? "Questionnaire de transition"}</p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Diagnostic stratégique</p>
            <p className="mt-2 text-2xl font-extrabold text-[#061a34]">{diagnosticScore != null ? `${diagnosticScore}/50` : "À démarrer"}</p>
            <p className="mt-1 text-sm text-slate-500">{data.profile.diagnostic_level ?? "Évaluation des compétences"}</p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Votre accompagnement</p>
            <p className="mt-2 text-2xl font-extrabold text-[#061a34]">{data.formations.length} formations</p>
            <p className="mt-1 text-sm text-slate-500">{data.messages.length} message{data.messages.length === 1 ? "" : "s"} conseiller</p>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
            <div className="flex items-start justify-between gap-5 bg-gradient-to-br from-[#0b3156] to-[#061a34] p-6 text-white sm:p-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#f3ced0]">Diagnostic de transition</p>
                {transitionDiagnostic ? (
                  <>
                    <p className="mt-4 font-serif text-5xl font-bold">{transitionDiagnostic.total}<span className="ml-2 text-lg font-semibold text-white/65">/100</span></p>
                    <p className="mt-2 text-lg font-bold">{transitionDiagnostic.label}</p>
                    <p className="mt-2 text-sm text-white/65">Dernière évaluation · {formatDate(transitionDiagnostic.submitted_at)}</p>
                  </>
                ) : (
                  <>
                    <h2 className="mt-4 font-serif text-2xl font-bold">Votre indice reste à établir.</h2>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-white/70">Complétez le questionnaire de transition avec l’adresse e-mail de votre compte pour retrouver votre résultat ici.</p>
                  </>
                )}
              </div>
              {transitionDiagnostic && (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-[6px] border-white/20 text-xl font-extrabold text-white sm:h-24 sm:w-24">
                  {transitionDiagnostic.total}%
                </div>
              )}
            </div>
            {transitionDiagnostic ? (
              <div className="space-y-4 p-6 sm:p-8">
                {transitionDiagnostic.breakdown.map((item) => (
                  <div key={item.label}>
                    <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-slate-700">{item.label}</span>
                      <span className="shrink-0 font-bold text-[#061a34]">{item.points}/{item.maximum}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-[#d32f3c]" style={{ width: `${item.maximum ? (item.points / item.maximum) * 100 : 0}%` }} />
                    </div>
                  </div>
                ))}
                <p className="border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">Indice indicatif destiné à préparer votre échange avec notre équipe, et non à constituer une évaluation professionnelle.</p>
              </div>
            ) : (
              <div className="p-6 sm:p-8">
                <Link href="/diagnostic" className="inline-flex items-center gap-2 text-sm font-bold text-[#d32f3c] hover:text-[#b8202d]">
                  Remplir le questionnaire <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </article>

          <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#d32f3c]">Conseil personnalisé</p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#061a34]">Vos prochaines étapes</h2>
              </div>
              <Link href="/formations" className="shrink-0 text-sm font-bold text-[#d32f3c] hover:text-[#b8202d]">Catalogue</Link>
            </div>
            {data.coaching.length ? (
              <div className="mt-6 space-y-4">
                {data.coaching.map((item) => (
                  <article key={item.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <h3 className="font-bold text-[#061a34]">{item.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-[#0b446d]">{item.coach}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-6 rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">Aucune recommandation de coaching pour le moment.</p>
            )}
          </section>
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#d32f3c]">À votre rythme</p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#061a34] sm:text-3xl">Formations recommandées</h2>
            </div>
            <Link href="/formations" className="text-sm font-bold text-[#d32f3c] hover:text-[#b8202d]">Voir toutes les formations →</Link>
          </div>
          {data.formations.length ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {data.formations.map((item) => {
                const progress = item.progress_status === "completed" ? 100 : item.progress_status === "in_progress" ? 50 : 0;
                const progressLabel = item.progress_status === "completed" ? "Terminée" : item.progress_status === "in_progress" ? "En cours" : "À commencer";
                return (
                  <article key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                    <Image src={item.image_url} alt="" width={700} height={400} className="h-44 w-full object-cover" />
                    <div className="p-5">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#d32f3c]">{item.level} <span className="px-1 text-slate-300">·</span> {item.duration}</p>
                      <h3 className="mt-2 font-serif text-xl font-bold text-[#061a34]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                      <div className="mt-5 flex items-center justify-between text-xs font-semibold text-slate-500">
                        <span>Progression</span><span>{progressLabel}</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-[#0b446d] transition-all" style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="mt-5 rounded-2xl bg-white p-6 text-sm text-slate-600 shadow-sm ring-1 ring-slate-200">Aucune formation n’est recommandée pour le moment. Consultez le catalogue pour découvrir nos programmes.</p>
          )}
        </section>

        {data.messages.length > 0 && (
          <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#d32f3c]">Votre conseiller</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#061a34]">Messages</h2>
            <div className="mt-5 space-y-3">
              {data.messages.map((message) => (
                <article key={message.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-sm leading-6 text-slate-700">{message.content}</p>
                  <p className="mt-2 text-xs text-slate-500">{formatDate(message.created_at)}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
