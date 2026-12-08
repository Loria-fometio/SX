import Footer from "../component/footer";
import Header from "../component/header";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section-soft border-b border-slate-100">
          <div className="container-site py-16 sm:py-20">
            <p className="hero-label">À propos de Strategix Africa</p>
            <h1 className="display-title mt-5 max-w-4xl text-[#0b446d]">
              Transformer les ambitions africaines en trajectoires durables.
            </h1>
            <p className="body-copy mt-6 max-w-2xl text-lg">
              Strategix accompagne les entrepreneurs, dirigeants et organisations qui veulent clarifier leur vision, structurer leur croissance et créer une valeur durable.
            </p>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="container-site grid gap-12 md:grid-cols-2">
            <div>
              <p className="hero-label">Notre mission</p>
              <h2 className="section-title mt-4 text-[#0b446d]">
                Donner aux décideurs les moyens d’agir avec justesse.
              </h2>
            </div>
            <div className="body-copy space-y-5">
              <p>
                Nous réunissons conseil stratégique, ingénierie financière, formation et coaching dans une approche concrète, adaptée aux réalités des marchés africains.
              </p>
              <p>
                Chaque accompagnement commence par une écoute attentive et se traduit par des décisions mieux structurées, des équipes plus autonomes et des résultats mesurables.
              </p>
            </div>
          </div>
        </section>

        <section className="section-soft py-20">
          <div className="container-site grid gap-5 sm:grid-cols-3">
            {[
              ["Clarté", "Rendre les choix stratégiques lisibles et actionnables."],
              ["Exigence", "Fonder chaque recommandation sur une analyse rigoureuse."],
              ["Ancrage", "Construire des solutions qui respectent les contextes locaux."],
            ].map(([title, text]) => (
              <article key={title} className="bg-white p-7 shadow-sm ring-1 ring-slate-100">
                <h2 className="text-xl font-extrabold text-[#0b446d]">{title}</h2>
                <p className="body-copy mt-3 text-sm">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
