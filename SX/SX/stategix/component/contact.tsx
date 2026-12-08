"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">

        <label className="text-sm font-semibold">
          Nom

          <input
            required
            className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#319b86]"
          />
        </label>

        <label className="text-sm font-semibold">
          Email

          <input
            type="email"
            required
            className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#319b86]"
          />
        </label>
      </div>

      <label className="mt-5 block text-sm font-semibold">
        Sujet

        <input
          required
          className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#319b86]"
        />
      </label>

      <label className="mt-5 block text-sm font-semibold">
        Votre besoin

        <textarea
          required
          rows={5}
          className="mt-2 w-full resize-none rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-[#319b86]"
        />
      </label>

      <button
        type="submit"
        className="btn-primary mt-5"
      >
        Envoyer ma demande
      </button>

      {sent && (
        <p className="mt-4 text-sm font-semibold text-[#24816e]">
          Merci. Votre demande est prête à être traitée.
        </p>
      )}
    </form>
  );
}