import Link from "next/link";
import ConnectionForm from "../../component/connection-form";
import Footer from "../../component/footer";
import Header from "../../component/header";

export default function ConnexionPage() {
  return <div className="auth-page"><Header /><main className="section-soft min-h-[calc(100vh-74px)] py-14 sm:py-20"><div className="mx-auto grid w-[min(100%-28px,940px)] items-center gap-12 md:grid-cols-[.9fr_1.1fr]"><div className="reveal-up"><p className="hero-label">Espace client</p><h1 className="display-title mt-4 text-[#0b446d]">Reprenez le fil de votre stratégie.</h1><p className="body-copy mt-5 max-w-md">Retrouvez votre feuille de route, vos recommandations et vos sessions depuis votre espace personnel.</p><Link href="/" className="mt-6 inline-flex text-sm font-bold text-[#319b86]">← Retour à l&apos;accueil</Link></div><div className="reveal-up reveal-delay-1"><ConnectionForm /></div></div></main><Footer /></div>;
}
