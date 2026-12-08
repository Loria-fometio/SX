"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    if (password !== form.get("confirmPassword")) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("name") ?? "").trim(),
          email: String(form.get("email") ?? "").trim(),
          password,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "La création du compte a échoué.");
        return;
      }

      router.push(result.redirect ?? "/dashboard");
      router.refresh();
    } catch {
      setError("Impossible de joindre le serveur. Réessayez dans un instant.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
      <label className="block text-sm font-semibold text-[#182536]">
        Nom complet
        <input name="name" required maxLength={120} autoComplete="name" className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#d32f3c]" />
      </label>
      <label className="mt-5 block text-sm font-semibold text-[#182536]">
        Adresse e-mail
        <input name="email" required type="email" autoComplete="email" className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#d32f3c]" />
      </label>
      <label className="mt-5 block text-sm font-semibold text-[#182536]">
        Mot de passe
        <input name="password" required minLength={8} maxLength={128} type="password" autoComplete="new-password" className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#d32f3c]" />
      </label>
      <label className="mt-5 block text-sm font-semibold text-[#182536]">
        Confirmer le mot de passe
        <input name="confirmPassword" required minLength={8} maxLength={128} type="password" autoComplete="new-password" className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#d32f3c]" />
      </label>
      {error && <p role="alert" className="mt-4 text-sm text-[#d32f3c]">{error}</p>}
      <button disabled={loading} type="submit" className="btn-primary mt-6 w-full disabled:opacity-60">
        {loading ? "Création du compte…" : "Créer mon compte"}
      </button>
      <p className="mt-5 text-center text-xs text-slate-500">
        Vous avez déjà un compte ? <Link href="/connexion" className="font-bold text-[#d32f3c]">Se connecter</Link>
      </p>
    </form>
  );
}