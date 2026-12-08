"use client";

import Link from "next/link";
import { Fragment } from "react";
import { useEffect, useState, type FormEvent } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  diagnostic_score?: number;
  diagnostic_level?: string;
  diagnostic_date?: string;
  transition_questionnaire_submitted_at?: string | null;
  transition_score?: number | null;
  transition_score_label?: string | null;
};

type EditValues = { name: string; email: string; password: string };

export default function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<EditValues>({ name: "", email: "", password: "" });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/users")
      .then(async (response) => {
        if (response.status === 403) return { forbidden: true as const };
        if (!response.ok) throw new Error("Impossible de charger les utilisateurs.");
        const data = await response.json();
        return { forbidden: false as const, users: data.users as User[] };
      })
      .then((result) => {
        if (cancelled) return;
        if (result.forbidden) setForbidden(true);
        else setUsers(result.users);
      })
      .catch(() => {
        if (!cancelled) setError("Impossible de charger les utilisateurs.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  function startEditing(user: User) {
    setEditingId(user.id);
    setEditValues({ name: user.name, email: user.email, password: "" });
    setError("");
    setNotice("");
  }

  async function saveUser(event: FormEvent<HTMLFormElement>, id: number) {
    event.preventDefault();
    setError("");
    setNotice("");
    const response = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...editValues }),
    });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error ?? "Impossible de modifier cet utilisateur.");
      return;
    }
    setUsers((current) => current.map((user) => user.id === id ? { ...user, ...result.user } : user));
    setEditingId(null);
    setNotice("Utilisateur modifié.");
  }

  async function deleteUser(user: User) {
    if (!window.confirm(`Supprimer le compte de ${user.name} (${user.email}) ? Cette action est définitive.`)) return;
    setError("");
    setNotice("");
    const response = await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id }),
    });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error ?? "Impossible de supprimer cet utilisateur.");
      return;
    }
    setUsers((current) => current.filter((item) => item.id !== user.id));
    setNotice("Utilisateur supprimé.");
  }

  return (
    <main className="section-soft min-h-screen py-10">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="reference-kicker">Administration</p>
            <h1 className="section-title mt-3">Gestion des utilisateurs</h1>
          </div>
          <Link href="/admin/users/new" className="reference-button reference-button-red">Ajouter un utilisateur</Link>
        </div>

        {notice && <p role="status" className="mt-6 border-l-4 border-emerald-600 bg-white p-4 text-sm">{notice}</p>}
        {error && <p role="alert" className="mt-6 border-l-4 border-[#d32f3c] bg-white p-4 text-sm">{error}</p>}
        {forbidden ? (
          <p className="mt-8 bg-white p-6 text-sm">Accès réservé à l’administration.</p>
        ) : loading ? (
          <p className="mt-8 text-sm text-slate-600">Chargement…</p>
        ) : users.length === 0 ? (
          <p className="mt-8 bg-white p-6 text-sm text-slate-600 shadow-sm ring-1 ring-slate-200">Aucun utilisateur à afficher.</p>
        ) : (
          <div className="mt-8 overflow-x-auto bg-white shadow-sm ring-1 ring-slate-200">
            <table className="w-full min-w-190 text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr><th className="p-4">Nom</th><th className="p-4">E-mail</th><th className="p-4">Score du diagnostic</th><th className="p-4">Indice d’adéquation</th><th className="p-4">Questionnaire de transition</th><th className="p-4">Actions</th></tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <Fragment key={user.id}>
                    <tr key={user.id} className="border-b border-slate-100">
                      <td className="p-4 font-semibold text-[#061a34]">{user.name}</td>
                      <td className="p-4">{user.email}</td>
                      <td className="p-4">{user.diagnostic_level ? `${user.diagnostic_level} · ${user.diagnostic_score ?? "—"}/50` : "Non calculé"}</td>
                      <td className="p-4">{typeof user.transition_score === "number" ? `${user.transition_score}/100 · ${user.transition_score_label}` : "—"}</td>
                      <td className="p-4">{user.transition_questionnaire_submitted_at ? `Reçu · ${new Date(user.transition_questionnaire_submitted_at).toLocaleDateString("fr-FR")}` : "Non reçu"}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-4">
                          <button type="button" onClick={() => editingId === user.id ? setEditingId(null) : startEditing(user)} className="font-semibold text-[#0b446d] hover:text-[#d32f3c]">{editingId === user.id ? "Fermer" : "Modifier"}</button>
                          <button type="button" onClick={() => deleteUser(user)} className="font-semibold text-[#b4232f] hover:underline">Supprimer</button>
                        </div>
                      </td>
                    </tr>
                    {editingId === user.id && (
                      <tr key={`${user.id}-edit`} className="border-b border-slate-200 bg-slate-50">
                        <td colSpan={6} className="p-4 sm:p-6">
                          <form onSubmit={(event) => saveUser(event, user.id)} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <label className="text-xs font-bold uppercase text-slate-600">Nom
                              <input required maxLength={120} value={editValues.name} onChange={(event) => setEditValues((current) => ({ ...current, name: event.target.value }))} className="mt-2 w-full border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal normal-case text-[#061a34]" />
                            </label>
                            <label className="text-xs font-bold uppercase text-slate-600">E-mail
                              <input required type="email" value={editValues.email} onChange={(event) => setEditValues((current) => ({ ...current, email: event.target.value }))} className="mt-2 w-full border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal normal-case text-[#061a34]" />
                            </label>
                            <label className="text-xs font-bold uppercase text-slate-600">Nouveau mot de passe (facultatif)
                              <input type="password" minLength={8} maxLength={128} autoComplete="new-password" value={editValues.password} onChange={(event) => setEditValues((current) => ({ ...current, password: event.target.value }))} className="mt-2 w-full border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal normal-case text-[#061a34]" />
                            </label>
                            <div className="flex items-end gap-3">
                              <button type="submit" className="reference-button reference-button-red">Enregistrer</button>
                              <button type="button" onClick={() => setEditingId(null)} className="text-sm font-semibold text-slate-600">Annuler</button>
                            </div>
                          </form>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}