"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { TransitionScore } from "@/lib/transition-score";

type IntakePayload = Record<string, string | number | string[]>;
type Submission = { id: number; payload: IntakePayload; status: string; submitted_at: string; score: TransitionScore };

const fields: [string, string][] = [
  ["fullName", "Nom et prénom"],
  ["age", "Âge"],
  ["city", "Ville de résidence"],
  ["maritalStatus", "Situation matrimoniale"],
  ["maritalStatusOther", "Autre situation matrimoniale"],
  ["phone", "Téléphone / WhatsApp"],
  ["email", "E-mail"],
  ["currentRole", "Profession / poste actuel"],
  ["organization", "Organisation"],
  ["yearsExperience", "Années d’expérience"],
  ["expertise", "Domaine d’expertise"],
  ["responsibility", "Niveau de responsabilité"],
  ["responsibilityOther", "Autre niveau de responsabilité"],
  ["currentSituation", "Situation actuelle"],
  ["currentSituationOther", "Autre situation actuelle"],
  ["transitionDirection", "Direction souhaitée"],
  ["transitionDirectionOther", "Autre direction"],
  ["monetizableProject", "Projet monétisable"],
  ["projectOther", "Autre projet"],
  ["transferableSkills", "Compétences transférables"],
  ["interviewFormat", "Format d’entretien"],
  ["interviewFormatOther", "Autre format d’entretien"],
  ["availability", "Disponibilités"],
  ["comments", "Commentaires"],
];

const valueLabels: Record<string, string> = {
  single: "Célibataire",
  married: "Marié(e)",
  widowed: "Veuf(ve)",
  "top-management": "Top Management (DG/DGA)",
  "senior-management": "Cadre senior / Directeur",
  "division-head": "Chef de division ou de département",
  "service-head": "Chef service ou adjoint",
  "experienced-staff": "Cadre ou agent expérimenté",
  active: "En pleine activité",
  "preparing-retirement": "Prépare sa retraite",
  intrapreneurial: "Élan intrapreneurial",
  entrepreneurial: "Cap entrepreneurial",
  "active-retirement": "Retraite active",
  "all-above": "Toutes les options ci-dessus",
  yes: "Oui",
  no: "Non",
  "in-person": "Présentiel",
  remote: "Distanciel (visioconférence)",
};

function formatValue(value: string | number | string[]) {
  const values = Array.isArray(value) ? value : [String(value)];
  return values.map((item) => valueLabels[item] ?? item).join(", ") || "—";
}

export default function QuestionnaireSubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);

  useEffect(() => {
    fetch("/api/admin/questionnaires")
      .then(async (response) => {
        if (response.status === 403) {
          setForbidden(true);
          return null;
        }
        return response.ok ? response.json() : null;
      })
      .then((data) => {
        if (data) setSubmissions(data.submissions);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="section-soft min-h-screen py-10">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="reference-kicker">Administration</p>
            <h1 className="section-title mt-3">Questionnaires de transition</h1>
          </div>
          <Link href="/admin" className="text-sm font-bold text-[#d32f3c]">Retour au tableau de bord</Link>
        </div>

        {forbidden ? (
          <p role="alert" className="mt-8 border-l-4 border-[#d32f3c] bg-white p-5 text-sm">Accès réservé à l’administration.</p>
        ) : loading ? (
          <p className="mt-8 text-sm text-slate-600">Chargement des réponses…</p>
        ) : submissions.length === 0 ? (
          <p className="mt-8 bg-white p-6 text-sm text-slate-600 shadow-sm ring-1 ring-slate-200">Aucun questionnaire reçu pour le moment.</p>
        ) : (
          <section className="mt-8 space-y-4" aria-label="Questionnaires reçus">
            {submissions.map((submission) => (
              <details key={submission.id} className="group bg-white shadow-sm ring-1 ring-slate-200">
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-5">
                  <span>
                    <span className="block font-bold text-[#061a34]">{submission.payload.fullName || "Sans nom"}</span>
                    <span className="mt-1 block text-sm text-slate-600">{submission.payload.email} · {submission.payload.phone}</span>
                    <span className="mt-1 block text-sm font-semibold text-[#0b446d]">Indice indicatif : {submission.score.total}/100 · {submission.score.label}</span>
                  </span>
                  <span className="text-right text-xs text-slate-500">
                    <span className="block">{new Date(submission.submitted_at).toLocaleString("fr-FR")}</span>
                    <span className="mt-1 block font-semibold uppercase text-[#d32f3c]">{submission.status === "new" ? "Nouveau" : submission.status}</span>
                  </span>
                </summary>
                <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
                  <h2 className="text-sm font-bold text-[#061a34]">Détail de l’indice indicatif</h2>
                  <dl className="mt-3 grid gap-x-8 sm:grid-cols-2">
                    {submission.score.breakdown.map((item) => (
                      <div key={item.label} className="flex justify-between gap-4 border-b border-slate-200 py-2 text-sm last:border-0">
                        <dt className="text-slate-600">{item.label}</dt>
                        <dd className="shrink-0 font-semibold text-[#061a34]">{item.points}/{item.maximum}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <dl className="grid gap-x-8 border-t border-slate-200 px-5 py-4 sm:grid-cols-2">
                  {fields.map(([key, label]) => (
                    <div key={key} className="border-b border-slate-100 py-3 last:border-0">
                      <dt className="text-xs font-bold uppercase text-slate-500">{label}</dt>
                      <dd className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-[#182536]">{formatValue(submission.payload[key] ?? "")}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}