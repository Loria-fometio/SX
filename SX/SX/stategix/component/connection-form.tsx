"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function ConnectionForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const form = new FormData(event.currentTarget);
      const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: form.get("email"), password: form.get("password") }) });
      const result = await response.json();
      if (!response.ok) return setError(result.error ?? "La connexion a échoué.");
      router.push(result.redirect);
    } catch {
      setError("Impossible de joindre le serveur. Réessayez dans un instant.");
    } finally {
      setLoading(false);
    }
  }

  return <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8"><div><label className="text-sm font-semibold text-[#182536]">Adresse e-mail<input name="email" required type="email" placeholder="vous@entreprise.com" className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#d32f3c]" /></label></div><label className="mt-5 block text-sm font-semibold text-[#182536]">Mot de passe<input name="password" required minLength={6} type="password" placeholder="••••••••" className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#d32f3c]" /></label>{error && <p role="alert" className="mt-4 text-sm text-[#d32f3c]">{error}</p>}<button disabled={loading} type="submit" className="btn-primary mt-6 w-full disabled:opacity-60">{loading ? "Connexion…" : "Se connecter"}</button><p className="mt-5 text-center text-xs text-slate-500">Pas encore de compte ? <Link href="/inscription" className="font-bold text-[#d32f3c]">Créer un compte</Link></p></form>;
}
