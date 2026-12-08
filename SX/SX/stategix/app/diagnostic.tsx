"use client";

import { useMemo, useState } from "react";

type QuestionOption = {
  id: string;
  title: string;
  description?: string;
  icon?: string;
};

type Step = {
  id: string;
  kind: "intro" | "choice" | "textarea" | "result";
  title?: string;
  description?: string;
  cta?: string;
  placeholder?: string;
  options?: QuestionOption[];
};

function StatusIcon({ type = "check" }: { type?: "check" | "spark" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {type === "spark" ? <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /> : <path d="m5 12 4 4L19 6" />}
    </svg>
  );
}

const steps: Step[] = [
  {
    id: "intro",
    kind: "intro",
    title: "Construisons Votre Plan de Croissance",
    description:
      "Répondez à 5 questions rapides pour que nous puissions vous recommander les bons programmes et le coaching adapté à votre entreprise. Nous analyserons votre stade actuel, votre secteur, vos objectifs et vos obstacles.",
    cta: "Commencer le Diagnostic",
  },
  {
    id: "situation",
    kind: "choice",
    title: "Quelle est votre situation actuelle ?",
    description: "Sélectionnez l’option qui représente le mieux votre situation actuelle.",
    options: [
      { id: "active", title: "Je suis encore en pleine activité", icon: "◔" },
      { id: "growth", title: "Phase de croissance", icon: "◫" },
      { id: "retirement", title: "Je prépare ma retraite", description: "Proche de la fin de carrière entre 0-5 ans de la retraite", icon: "◌" },
      { id: "other", title: "Autres", icon: "◍" },
    ],
  },
  {
    id: "format",
    kind: "choice",
    title: "Format souhaité pour l’entretien (1h30) ?",
    options: [
      { id: "presentiel", title: "Présentiel Distanciel", icon: "◉" },
      { id: "autre", title: "Autres", icon: "◫" },
      { id: "other-format", title: "Autre", icon: "◌" },
    ],
  },
  {
    id: "availability",
    kind: "textarea",
    title: "Disponible (Jours/heures)",
    placeholder: "Ex: Lundi et mercredi après 18h",
  },
  {
    id: "direction",
    kind: "choice",
    title: "Quelle direction souhaitez-vous donner à votre seconde carrière ?",
    description: "Nous prioriserons des cadres spécifiques en fonction de votre objectif.",
    options: [
      { id: "entrepreneurial", title: "L’en entrepreneuriat", description: "Créer de la valeur au sein de mon organisation actuelle", icon: "◔" },
      { id: "cap", title: "Le Cap entrepreneurial", description: "Lancer ma propre structure (Cabinet, Industrie, Agro-industriel etc)", icon: "◫" },
      { id: "strategy", title: "La retraite active", description: "Concevoir des stratégies de croissance et des pipelines de vente", icon: "◍" },
      { id: "other-direction", title: "Autres", icon: "◌" },
    ],
  },
  {
    id: "project",
    kind: "choice",
    title: "Possédez-vous un projet innovant ou une idée d’offre monétisable ?",
    description: "Cela nous aide à recommander des programmes adaptés à vos ressources. Nous ne vendrons jamais vos informations.",
    options: [
      { id: "yes", title: "Oui" },
      { id: "no", title: "Non" },
      { id: "other-project", title: "Autres" },
    ],
  },
  {
    id: "result",
    kind: "result",
    title: "Votre Plan Personnalisé est Prêt !",
    description: "Sur la base de vos réponses, nous vous avons associé à 3 programmes recommandés pour développer votre entreprise.",
  },
];

export default function DiagnosticPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selected, setSelected] = useState<Record<string, string>>({
    situation: "growth",
    format: "presentiel",
    direction: "strategy",
    project: "no",
  });
  const [availability, setAvailability] = useState("");

  const step = steps[stepIndex];
  const progress = ((stepIndex + 1) / steps.length) * 100;

  const progressLabel = useMemo(() => {
    if (stepIndex === 0) return "Étape 1 sur 6";
    if (stepIndex === steps.length - 1) return "Étape 6 sur 6";
    return `Étape ${stepIndex + 1} sur 6`;
  }, [stepIndex]);

  const goNext = () => setStepIndex((value) => Math.min(value + 1, steps.length - 1));
  const goBack = () => setStepIndex((value) => Math.max(value - 1, 0));

  const setChoice = (id: string) => {
    const key =
      step.id === "situation"
        ? "situation"
        : step.id === "format"
          ? "format"
          : step.id === "direction"
            ? "direction"
            : "project";
    setSelected((prev) => ({ ...prev, [key]: id }));
  };

  return (
    <div className="min-h-screen bg-[#f3f1ee] text-[#0d2232]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#f9f8f7] px-5 py-3 shadow-[0_1px_0_rgba(15,42,59,0.04)]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="brand-mark">
              <span className="brand-letter">Strategi</span>
              <span className="brand-x">X</span>
            </div>
            <div className="hidden text-[11px] text-slate-500 md:block">La stratégie, c’est Strategix</div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-[12px] text-slate-500 md:inline">Prêt à évoluer ?</span>
            <button className="rounded-[10px] bg-[#1f90d0] px-4 py-2 text-[12px] font-semibold text-white shadow-sm">
              Quiz de Diagnostic
            </button>
          </div>
        </div>
      </header>

      <main className="flex justify-center px-4 py-10 md:py-16">
        <div className="reveal-up w-full max-w-[820px] rounded-[18px] border border-[#d8d8d3] bg-[#f5f5f3] px-5 py-5 shadow-[0_1px_0_rgba(15,42,59,0.03)] md:px-8 md:py-8">
          {step.kind === "intro" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.12em] text-[#3d7ea8]">
                <span>Flux diagnostique</span>
                <span className="text-[#6b7280]">{progressLabel}</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#dfe4e7]">
                <div className="h-full rounded-full bg-[#4aa7d4]" style={{ width: `${Math.max(16, progress)}%` }} />
              </div>

              <div className="flex items-center justify-center gap-2 py-5 text-[15px] font-semibold text-[#4f7fa1]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#dff2f8] text-[#237ea5]"><StatusIcon type="spark" /></span>
                <span>Évaluation personnalisée</span>
              </div>

              <h1 className="text-center text-[44px] font-black leading-[1.08] tracking-[-0.05em] text-[#0d2232] md:text-[54px]">
                {step.title}
              </h1>

              <p className="mx-auto max-w-[620px] text-center text-[18px] leading-[1.7] text-[#4a5967]">
                {step.description}
              </p>

              <div className="mt-8 flex items-center justify-center gap-3 text-[15px] font-medium text-[#3a586d]">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#4aa7d4] text-[12px] text-[#4aa7d4]">◔</span>
                  Environ 2 minutes
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[12px] text-[#4aa7d4]">✓</span>
                  100% Gratuit & Sur Mesure
                </span>
              </div>

              <div className="pt-6 text-center">
                <button
                  onClick={goNext}
                  className="inline-flex min-w-[280px] items-center justify-center rounded-[12px] bg-[#0a3d64] px-6 py-4 text-base font-bold text-white shadow-md transition hover:bg-[#0a3250]"
                >
                  {step.cta}
                </button>
              </div>
            </div>
          )}

          {step.kind === "choice" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.12em] text-[#3d7ea8]">
                <span>Flux diagnostique</span>
                <span className="text-[#6b7280]">{progressLabel}</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#dfe4e7]">
                <div className="h-full rounded-full bg-[#4aa7d4]" style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} />
              </div>

              <div className="space-y-3">
                <h2 className="text-[42px] font-black leading-[1.08] tracking-[-0.05em] text-[#0d2232]">
                  {step.title}
                </h2>
                {step.description && <p className="text-[18px] leading-[1.6] text-[#60707d]">{step.description}</p>}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {step.options?.map((option) => {
                  const currentKey = step.id === "situation" ? selected.situation : step.id === "format" ? selected.format : step.id === "direction" ? selected.direction : selected.project;
                  const isSelected = currentKey === option.id;

                  return (
                    <button
                      key={option.id}
                      onClick={() => {
                        setChoice(option.id);
                        if (step.id !== "project") {
                          setTimeout(goNext, 120);
                        }
                      }}
                      className={`group flex min-h-[120px] w-full items-center justify-between rounded-[16px] border p-5 text-left transition ${
                        isSelected
                          ? "border-[#2e8dc1] bg-[#ecf8ff] shadow-[inset_0_0_0_2px_rgba(46,141,193,0.2)]"
                          : "border-[#c9d4d9] bg-transparent hover:border-[#97b9d1]"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ebf3f5] text-[24px] text-[#2a87b0]">
                          {option.icon ?? "◧"}
                        </div>
                        <div>
                          <div className="text-[18px] font-bold text-[#0d2232]">{option.title}</div>
                          {option.description && <div className="mt-1 text-[14px] leading-[1.5] text-[#5f6d78]">{option.description}</div>}
                        </div>
                      </div>

                      <div className={`h-6 w-6 rounded-full border-2 ${isSelected ? "border-[#2f9ac5] bg-[#2f9ac5] ring-4 ring-[#d8effa]" : "border-[#6d7d88] bg-transparent"}`} />
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between pt-4">
                <button onClick={goBack} className="rounded-[12px] border border-[#89a3b3] bg-transparent px-6 py-3 text-[16px] font-semibold text-[#0d2232] transition hover:bg-white">
                  Retour
                </button>
                {step.id === "project" ? (
                  <button onClick={goNext} className="rounded-[12px] bg-[#0a3d64] px-6 py-3 text-[16px] font-semibold text-white shadow-md transition hover:bg-[#0a3250]">
                    Question Suivante
                  </button>
                ) : (
                  <div className="text-sm text-slate-400">Sélectionnez une option</div>
                )}
              </div>
            </div>
          )}

          {step.kind === "textarea" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.12em] text-[#3d7ea8]">
                <span>Flux diagnostique</span>
                <span className="text-[#6b7280]">{progressLabel}</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#dfe4e7]">
                <div className="h-full rounded-full bg-[#4aa7d4]" style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} />
              </div>

              <div className="space-y-3">
                <h2 className="text-[42px] font-black leading-[1.08] tracking-[-0.05em] text-[#0d2232]">{step.title}</h2>
              </div>

              <textarea
                value={availability}
                onChange={(event) => setAvailability(event.target.value)}
                placeholder={step.placeholder}
                className="min-h-[180px] w-full rounded-[18px] border-2 border-[#1f90d0] bg-[#f8f8f8] p-5 text-[18px] text-[#0d2232] shadow-[inset_0_1px_0_rgba(15,42,59,0.02)] outline-none placeholder:text-[#7e8a95]"
              />

              <div className="flex justify-between pt-4">
                <button onClick={goBack} className="rounded-[12px] border border-[#89a3b3] bg-transparent px-6 py-3 text-[16px] font-semibold text-[#0d2232] transition hover:bg-white">
                  Retour
                </button>
                <button onClick={goNext} className="rounded-[12px] bg-[#0a3d64] px-6 py-3 text-[16px] font-semibold text-white shadow-md transition hover:bg-[#0a3250]">
                  Question Suivante
                </button>
              </div>
            </div>
          )}

          {step.kind === "result" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.12em] text-[#3d7ea8]">
                <span>Flux diagnostique</span>
                <span className="text-[#6b7280]">{progressLabel}</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#dfe4e7]">
                <div className="h-full rounded-full bg-[#4aa7d4]" style={{ width: "100%" }} />
              </div>

              <div className="flex flex-col items-center pt-6 text-center">
                <div className="mb-5 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#dff2f8] text-[36px] text-[#2f9ac5]">
                  <StatusIcon type="spark" />
                </div>
                <h2 className="text-[50px] font-black leading-[1.06] tracking-[-0.05em] text-[#0d2232]">
                  {step.title}
                </h2>
                <p className="mt-4 max-w-[620px] text-[18px] leading-[1.7] text-[#51606d]">
                  {step.description}
                </p>
              </div>

              <div className="space-y-4 pt-6">
                <h3 className="text-center text-[16px] font-black uppercase tracking-[0.12em] text-[#1c5d82]">
                  Vos parcours recommandés
                </h3>

                {[{ title: "Séminaire Management & Leadership", meta: "3 Jours" }, { title: "Coaching Stratégique Personnalisé", meta: "Coaching • Sessions 1-on-1" }, { title: "Audit Organisationnel & Stratégique", meta: "Audit • Sur Mesure" }].map((item) => (
                  <div key={item.title} className="flex items-center justify-between rounded-[14px] border border-[#d3dfe6] bg-[#eef1f3] px-5 py-4 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#dff4fa] text-[#2f9ac5]">✓</div>
                      <div>
                        <div className="text-[18px] font-bold text-[#0d2232]">{item.title}</div>
                        <div className="mt-1 text-[14px] text-[#5d6d78]">{item.meta}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 pt-6 md:flex-row">
                <button onClick={goBack} className="flex-1 rounded-[12px] border border-[#89a3b3] bg-transparent px-5 py-4 text-[18px] font-semibold text-[#0d2232] transition hover:bg-white">
                  Réserver un Appel
                </button>
                <button className="flex-1 rounded-[12px] bg-[#0a3d64] px-5 py-4 text-[18px] font-bold text-white shadow-md transition hover:bg-[#0a3250]">
                  Voir Mon Plan Complet
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
