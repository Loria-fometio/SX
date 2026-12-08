"use client";

import { useState, type FormEvent } from "react";
import Footer from "@/component/footer";
import Header from "@/component/header";
import type { TransitionScore } from "@/lib/transition-score";

type TransitionDirection = "intrapreneurial" | "entrepreneurial" | "active-retirement" | "all-above";

type IntakeValues = {
  fullName: string;
  age: string;
  city: string;
  maritalStatus: string;
  maritalStatusOther: string;
  phone: string;
  email: string;
  currentRole: string;
  organization: string;
  yearsExperience: string;
  expertise: string;
  responsibility: string;
  responsibilityOther: string;
  currentSituation: string;
  currentSituationOther: string;
  transitionDirection: TransitionDirection[];
  transitionDirectionOther: string;
  monetizableProject: string;
  projectOther: string;
  transferableSkills: string;
  interviewFormat: string;
  interviewFormatOther: string;
  availability: string;
  comments: string;
};

const initialValues: IntakeValues = {
  fullName: "",
  age: "",
  city: "",
  maritalStatus: "",
  maritalStatusOther: "",
  phone: "",
  email: "",
  currentRole: "",
  organization: "",
  yearsExperience: "",
  expertise: "",
  responsibility: "",
  responsibilityOther: "",
  currentSituation: "",
  currentSituationOther: "",
  transitionDirection: [],
  transitionDirectionOther: "",
  monetizableProject: "",
  projectOther: "",
  transferableSkills: "",
  interviewFormat: "",
  interviewFormatOther: "",
  availability: "",
  comments: "",
};

const inputClass = "mt-2 w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#061a34] outline-none focus:border-[#d32f3c] focus:ring-2 focus:ring-[#d32f3c]/15";
const labelClass = "block text-sm font-semibold text-[#182536]";
const options = {
  maritalStatus: [["single", "Célibataire"], ["married", "Marié(e)"], ["widowed", "Veuf(ve)"], ["other", "Autre"]],
  responsibility: [["top-management", "Top Management (DG/DGA)"], ["senior-management", "Cadre senior / Directeur, Dir-Adj, Sous-Directeur"], ["division-head", "Chef de division ou de département"], ["service-head", "Chef service ou adjoint"], ["experienced-staff", "Cadre ou agent expérimenté"], ["other", "Autre"]],
  currentSituation: [["active", "Je suis encore en pleine activité."], ["preparing-retirement", "Je prépare ma retraite (0 à 5 ans avant la retraite)."], ["other", "Autre"]],
  transitionDirection: [["intrapreneurial", "L’Élan Intrapreneurial : créer de la valeur au sein de mon organisation actuelle."], ["entrepreneurial", "Le Cap Entrepreneurial : lancer ma propre structure."], ["active-retirement", "La Retraite Active : réussir la transition et rester influent après le salariat."], ["all-above", "Autre : toutes les options ci-dessus."]],
  monetizableProject: [["yes", "Oui"], ["no", "Non"], ["other", "Autre"]],
  interviewFormat: [["in-person", "Présentiel"], ["remote", "Distanciel (visioconférence)"], ["other", "Autre"]],
} as const;

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-slate-200 py-8">
      <legend className="px-0 text-lg font-extrabold text-[#061a34]">
        <span className="mr-2 text-[#d32f3c]">{number}</span>{title}
      </legend>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function TextField({ label, value, onChange, type = "text", required = true, min, max, hint }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  min?: number;
  max?: number;
  hint?: string;
}) {
  return (
    <label className={labelClass}>
      {label}
      <input className={inputClass} type={type} value={value} onChange={(event) => onChange(event.target.value)} required={required} min={min} max={max} />
      {hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}
    </label>
  );
}

export default function TransitionQuestionnaire() {
  const [values, setValues] = useState<IntakeValues>(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<TransitionScore | null>(null);

  function update<Key extends keyof IntakeValues>(key: Key, value: IntakeValues[Key]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function toggleDirection(direction: TransitionDirection) {
    const selected = values.transitionDirection.includes(direction);
    update("transitionDirection", selected
      ? values.transitionDirection.filter((item) => item !== direction)
      : [...values.transitionDirection.filter((item) => item !== "all-above" && direction !== "all-above"), direction]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/diagnostic/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, age: Number(values.age), yearsExperience: Number(values.yearsExperience) }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Impossible d’envoyer le formulaire. Vérifiez les champs et réessayez.");
        return;
      }
      setScore(result.score);
      setSubmitted(true);
    } catch {
      setError("Une erreur est survenue. Vérifiez votre connexion et réessayez.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f7f5]">
      <Header />
      <main className="flex-1">
        <section className="formations-hero">
          <div className="container-site py-14 sm:py-18">
            <p className="reference-kicker">Entretien de transition professionnelle</p>
            <h1 className="display-title mt-4 max-w-3xl text-white">Préparez votre seconde carrière.</h1>
            <p className="mt-5 max-w-2xl text-white/80">Partagez votre parcours, vos projets et vos disponibilités pour préparer un entretien personnalisé de 1 h 30.</p>
          </div>
        </section>

        <section className="container-site py-10 sm:py-14">
          {submitted ? (
            <div role="status" className="mx-auto max-w-2xl border-l-4 border-emerald-600 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-extrabold text-[#061a34]">Votre questionnaire a bien été envoyé.</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">Notre équipe étudiera vos réponses et vous recontactera pour organiser l’entretien.</p>
              {score && <p className="mt-4 text-sm font-semibold text-[#0b446d]">Votre indice indicatif : {score.total}/100 · {score.label}. Cet indice aide à préparer l’entretien et ne constitue pas une évaluation professionnelle.</p>}
            </div>
          ) : (
            <form onSubmit={submit} className="mx-auto max-w-4xl bg-white px-5 py-7 shadow-sm ring-1 ring-slate-200 sm:px-9 sm:py-9">
              <p className="mb-7 text-sm text-slate-600"><span className="font-semibold text-[#d32f3c]">*</span> Champs obligatoires. Les âges de 45 ans et plus et les parcours de 20 ans d’expérience ou plus sont la cible de cet entretien. Un indice indicatif sur 100 sera calculé à partir des critères du formulaire pour préparer l’entretien.</p>

              <Section number="I." title="État civil & identification">
                <TextField label="Nom et prénom *" value={values.fullName} onChange={(value) => update("fullName", value)} />
                <TextField label="Âge *" type="number" min={18} max={100} value={values.age} onChange={(value) => update("age", value)} hint="Public cible : 45 ans et plus." />
                <TextField label="Ville de résidence *" value={values.city} onChange={(value) => update("city", value)} />
                <label className={labelClass}>Situation matrimoniale *<select className={inputClass} required value={values.maritalStatus} onChange={(event) => update("maritalStatus", event.target.value)}><option value="">Choisir une réponse</option>{options.maritalStatus.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
                {values.maritalStatus === "other" && <TextField label="Précisez votre situation *" value={values.maritalStatusOther} onChange={(value) => update("maritalStatusOther", value)} />}
                <TextField label="Numéro de téléphone / WhatsApp *" type="tel" value={values.phone} onChange={(value) => update("phone", value)} />
                <TextField label="E-mail *" type="email" value={values.email} onChange={(value) => update("email", value)} />
              </Section>

              <Section number="II." title="Parcours professionnel (votre capital)">
                <TextField label="Profession / poste actuel *" value={values.currentRole} onChange={(value) => update("currentRole", value)} />
                <TextField label="Organisation (entreprise ou administration) *" value={values.organization} onChange={(value) => update("organization", value)} />
                <TextField label="Années d’expérience totale *" type="number" min={0} max={80} value={values.yearsExperience} onChange={(value) => update("yearsExperience", value)} hint="Parcours cible : 20 ans et plus." />
                <label className={`${labelClass} sm:col-span-2`}>Domaine d’expertise métier *<textarea className={inputClass} rows={3} required value={values.expertise} onChange={(event) => update("expertise", event.target.value)} /></label>
                <label className={labelClass}>Niveau de responsabilité *<select className={inputClass} required value={values.responsibility} onChange={(event) => update("responsibility", event.target.value)}><option value="">Choisir un niveau</option>{options.responsibility.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
                {values.responsibility === "other" && <TextField label="Précisez votre niveau *" value={values.responsibilityOther} onChange={(value) => update("responsibilityOther", value)} />}
              </Section>

              <Section number="III." title="Évaluation du projet de transition">
                <label className={labelClass}>Quelle est votre situation actuelle ? *<select className={inputClass} required value={values.currentSituation} onChange={(event) => update("currentSituation", event.target.value)}><option value="">Choisir une réponse</option>{options.currentSituation.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
                {values.currentSituation === "other" && <TextField label="Précisez votre situation *" value={values.currentSituationOther} onChange={(value) => update("currentSituationOther", value)} />}
                <fieldset className="sm:col-span-2">
                  <legend className={labelClass}>Quelle direction souhaitez-vous donner à votre seconde carrière ? * <span className="font-normal text-slate-500">(plusieurs choix possibles)</span></legend>
                  <div className="mt-3 grid gap-3">
                    {options.transitionDirection.map(([value, label]) => (
                      <label key={value} className="flex items-start gap-3 border border-slate-200 px-4 py-3 text-sm leading-relaxed text-slate-700">
                        <input type="checkbox" className="mt-1 accent-[#d32f3c]" checked={values.transitionDirection.includes(value as TransitionDirection)} onChange={() => toggleDirection(value as TransitionDirection)} />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <TextField label="Autre direction (facultatif)" required={false} value={values.transitionDirectionOther} onChange={(value) => update("transitionDirectionOther", value)} />
              </Section>

              <Section number="IV." title="Analyse du capital immatériel">
                <label className={labelClass}>Possédez-vous un projet innovant ou une idée d’offre monétisable ? *<select className={inputClass} required value={values.monetizableProject} onChange={(event) => update("monetizableProject", event.target.value)}><option value="">Choisir une réponse</option>{options.monetizableProject.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
                {values.monetizableProject === "other" && <TextField label="Précisez *" value={values.projectOther} onChange={(value) => update("projectOther", value)} />}
                <label className={`${labelClass} sm:col-span-2`}>Quelles sont vos trois compétences les plus transférables ? *</label>
                <textarea className={`${inputClass} -mt-3 sm:col-span-2`} rows={4} required value={values.transferableSkills} onChange={(event) => update("transferableSkills", event.target.value)} placeholder="Indiquez jusqu’à trois compétences" />
              </Section>

              <Section number="V." title="Modalités de l’entretien (1 h 30)">
                <label className={labelClass}>Format souhaité *<select className={inputClass} required value={values.interviewFormat} onChange={(event) => update("interviewFormat", event.target.value)}><option value="">Choisir un format</option>{options.interviewFormat.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
                {values.interviewFormat === "other" && <TextField label="Précisez le format *" value={values.interviewFormatOther} onChange={(value) => update("interviewFormatOther", value)} />}
                <label className={`${labelClass} sm:col-span-2`}>Disponibilités (jours et heures) *<textarea className={inputClass} rows={3} required value={values.availability} onChange={(event) => update("availability", event.target.value)} /></label>
                <label className={`${labelClass} sm:col-span-2`}>Commentaires <span className="font-normal text-slate-500">(facultatif)</span><textarea className={inputClass} rows={3} value={values.comments} onChange={(event) => update("comments", event.target.value)} /></label>
              </Section>

              {error && <p role="alert" className="mb-5 border-l-4 border-[#d32f3c] bg-[#fbeaec] p-4 text-sm text-[#061a34]">{error}</p>}
              <button type="submit" disabled={submitting} className="reference-button reference-button-red disabled:cursor-wait disabled:opacity-60">{submitting ? "Envoi en cours…" : "Envoyer le questionnaire"}</button>
            </form>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}