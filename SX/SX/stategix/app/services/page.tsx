import Link from "next/link";
import Footer from "../../component/footer";
import Header from "../../component/header";
import { services } from "../../lib/services";

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="services-hero border-b border-slate-100">
          <div className="container-site py-16 sm:py-24">
            <p className="hero-label reveal-up text-white/80">Ce que nous faisons</p>
            <h1 className="display-title reveal-up reveal-delay-1 mt-5 max-w-4xl text-white">Des expertises qui font avancer vos décisions.</h1>
            <p className="body-copy reveal-up reveal-delay-2 mt-6 max-w-2xl text-base text-white/85">Du diagnostic à l&apos;exécution, Strategix Africa accompagne les organisations ambitieuses avec des solutions concrètes, adaptées au terrain africain.</p>
          </div>
        </section>
        <section className="bg-white py-12 sm:py-16">
          <div className="container-site">
            <div className="mb-10 flex items-end justify-between gap-5">
              <div><p className="hero-label">Notre catalogue</p><h2 className="section-title mt-3 text-[#0b446d]">Une réponse pour chaque étape.</h2></div>
              <span className="hidden text-sm font-bold text-slate-400 sm:block">{services.length} expertises</span>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {services.map((service, index) => (
                <article key={service.slug} className="service-card interactive-lift reveal-up overflow-hidden rounded-xl border border-slate-200 bg-white" style={{ transitionDelay: `${index * 90}ms` }}>
                  <div className="service-image" style={{ backgroundImage: `url(${service.image})` }} />
                  <div className="p-6 sm:p-7">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#319b86]">0{index + 1} / Expertise</p>
                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#182536]">{service.title}</h2>
                    <p className="body-copy mt-4 text-sm">{service.description}</p>
                    <Link href={`/services/${service.slug}`} className="btn-primary mt-6 gap-2">Voir le détail <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section-soft py-14">
          <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><p className="hero-label">Un besoin précis ?</p><h2 className="section-title mt-3 text-[#0b446d]">Commençons par vous écouter.</h2></div><Link href="/diagnostic" className="btn-primary">Demander un diagnostic <span aria-hidden="true">→</span></Link></div>
        </section>
      </main>
      <Footer />
    </>
  );
}