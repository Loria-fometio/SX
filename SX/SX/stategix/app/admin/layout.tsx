import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav aria-label="Navigation administration" className="border-b border-slate-200 bg-white">
        <div className="container-site flex min-h-12 flex-wrap items-center gap-x-6 gap-y-2 py-3">
          <Link href="/admin" className="text-sm font-semibold text-[#0b446d] hover:text-[#d32f3c]">Suivi des parcours</Link>
          <Link href="/admin/users" className="text-sm font-semibold text-[#0b446d] hover:text-[#d32f3c]">Utilisateurs</Link>
          <Link href="/admin/questionnaires" className="text-sm font-semibold text-[#0b446d] hover:text-[#d32f3c]">Questionnaires reçus</Link>
          <Link href="/admin/users/new" className="text-sm font-semibold text-[#0b446d] hover:text-[#d32f3c]">Ajouter un utilisateur</Link>
        </div>
      </nav>
      {children}
    </>
  );
}