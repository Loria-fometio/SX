import Link from "next/link";
import Footer from "../../component/footer";
import Header from "../../component/header";
import SignupForm from "../../component/signup-form";

export default function SignupPage() {
  return (
    <div className="auth-page">
      <Header />
      <main className="section-soft min-h-[calc(100vh-74px)] py-14 sm:py-20">
        <div className="mx-auto grid w-[min(100%-28px,940px)] items-center gap-12 md:grid-cols-[.9fr_1.1fr]">
          <div className="reveal-up">
            <p className="hero-label">Espace client</p>
            <h1 className="display-title mt-4 text-[#0b446d]">Créez votre compte Strategix.</h1>
            <p className="body-copy mt-5 max-w-md">Accédez à votre espace personnel et poursuivez votre accompagnement.</p>
            <Link href="/" className="mt-6 inline-flex text-sm font-bold text-[#319b86]">← Retour à l&apos;accueil</Link>
          </div>
          <div className="reveal-up reveal-delay-1"><SignupForm /></div>
        </div>
      </main>
      <Footer />
    </div>
  );
}