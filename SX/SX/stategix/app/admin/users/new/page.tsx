"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function NewUserPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [createdEmail, setCreatedEmail] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Impossible de créer cet utilisateur.");
        return;
      }
      setCreatedEmail(result.user.email);
      setName("");
      setEmail("");
      setPassword("");
    } catch {
      setError("Impossible de joindre le serveur. Réessayez.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="section-soft min-h-screen py-10">
      <div className="container-site max-w-2xl">
        <p className="reference-kicker">Administration</p>
        <h1 className="section-title mt-3">Ajouter un utilisateur</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">Le compte sera créé avec le rôle utilisateur standard. Communiquez le mot de passe initial de manière sécurisée.</p>

        {createdEmail && <p role="status" className="mt-6 border-l-4 border-emerald-600 bg-white p-4 text-sm">Compte créé pour {createdEmail}.</p>}
        {error && <p role="alert" className="mt-6 border-l-4 border-[#d32f3c] bg-white p-4 text-sm">{error}</p>}

        <form onSubmit={submit} className="mt-8 space-y-5 bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <label className="block text-sm font-semibold text-[#182536]">
            Nom complet
            <input required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full border border-slate-300 px-3 py-2.5 outline-none focus:border-[#d32f3c]" />
          </label>
          <label className="block text-sm font-semibold text-[#182536]">
            Adresse e-mail
            <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full border border-slate-300 px-3 py-2.5 outline-none focus:border-[#d32f3c]" />
          </label>
          <label className="block text-sm font-semibold text-[#182536]">
            Mot de passe initial
            <input required type="password" minLength={8} maxLength={128} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full border border-slate-300 px-3 py-2.5 outline-none focus:border-[#d32f3c]" />
            <span className="mt-1 block text-xs font-normal text-slate-500">8 à 128 caractères.</span>
          </label>
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button type="submit" disabled={saving} className="reference-button reference-button-red disabled:opacity-60">{saving ? "Création…" : "Créer l’utilisateur"}</button>
            <Link href="/admin" className="text-sm font-semibold text-[#0b446d]">Retour au suivi</Link>
          </div>
        </form>
      </div>
    </main>
  );
}