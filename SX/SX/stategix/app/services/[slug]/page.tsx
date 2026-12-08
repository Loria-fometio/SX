import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../component/footer";
import Header from "../../../component/header";
import { getService, services } from "../../../lib/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="section-soft border-b border-slate-100 py-8 sm:py-14">
          <div className="container-site">
            <Link href="/services" className="text-sm font-bold text-[#319b86] hover:text-[#0b446d]">← Toutes les expertises</Link>
            <div className="mt-10 grid items-center gap-10 md:grid-cols-[1fr_.9fr]">
              <div className="reveal-up">
                <p className="hero-label">Expertise Strategix Africa</p>
                <h1 className="display-title mt-5 text-[#0b446d]">{service.title}</h1>
                <p className="body-copy mt-6 max-w-xl text-base">{service.description}</p>
                <Link href="/diagnostic" className="btn-primary mt-7">Parler à un expert <span aria-hidden="true">→</span></Link>
              </div>
              <div className="service-detail-image reveal-up reveal-delay-1" style={{ backgroundImage: `url(${service.image})` }} aria-label={service.title} role="img" />
            </div>
          </div>
        </section>
        <section className="bg-white py-14 sm:py-16">
          <div className="container-site grid gap-12 md:grid-cols-[.85fr_1.15fr]">
            <div><p className="hero-label">Notre approche</p><h2 className="section-title mt-3 text-[#0b446d]">Transformer la complexité en décisions.</h2><p className="body-copy mt-5">{service.detail}</p></div>
            <div><p className="hero-label">Ce que vous obtenez</p><div className="mt-5 grid gap-3">{service.results.map((result) => <div key={result} className="flex items-center gap-3 rounded-lg bg-[#f3f1ee] p-4 text-sm font-bold text-[#182536]"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#319b86] text-white" aria-hidden="true">✓</span>{result}</div>)}</div><div className="mt-8 flex flex-wrap items-center gap-3"><span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Pour</span>{service.audience.map((item) => <span key={item} className="rounded-full bg-[#edf5f8] px-3 py-1.5 text-xs font-bold text-[#2f6f8b]">{item}</span>)}</div></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}