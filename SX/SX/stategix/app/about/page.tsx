import Image from "next/image";
import Footer from "../../component/footer";
import Header from "../../component/header";

function ScaleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
      <path d="M12 3v18" />
      <path d="M5 7h14" />
      <path d="M5 7l-3 6h6l-3-6z" />
      <path d="M19 7l-3 6h6l-3-6z" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
      <rect x="4" y="14" width="3" height="6" />
      <rect x="10" y="10" width="3" height="10" />
      <rect x="16" y="6" width="3" height="14" />
    </svg>
  );
}

function InfinityIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-full w-full">
      <path d="M12 12c-2-2.5-4-4-6-4s-4 2-4 4 2 4 4 4 4-1.5 6-4c2-2.5 4-4 6-4s4 2 4 4-2 4-4 4-4-1.5-6-4z" />
    </svg>
  );
}

function SdgIcon({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm transition group-hover:border-[#e8c1c5] group-hover:bg-[#fbeaec]">
      <div className="relative flex h-full w-full items-center justify-center">
        <span className="absolute top-1.5 left-2 text-[10px] font-bold leading-none text-slate-400">{number}</span>
        <div className="h-6 w-6 text-[#d32f3c]">{children}</div>
      </div>
    </div>
  );
}

const values = [
  {
    title: "Honnêteté",
    text: "L’éthique, le respect, la compétence et l’équité fondent la confiance que nous construisons avec nos clients.",
    sdg: 16,
    icon: <ScaleIcon />,
  },
  {
    title: "Persévérance",
    text: "Détermination, motivation et espoir nous aident à poursuivre les objectifs malgré les difficultés.",
    sdg: 8,
    icon: <ChartIcon />,
  },
  {
    title: "Pérennité",
    text: "La qualité, la rigueur et le suivi inscrivent nos actions dans la durée.",
    sdg: 12,
    icon: <InfinityIcon />,
  },
];

const pillars = [
  {
    title: "Conseil stratégique",
    text: "Études de marché, audits organisationnels et financiers, gestion de crise et accompagnement à la stratégie d’entreprise.",
    image: "/images/conseil-sx.jpeg",
  },
  {
    title: "Formation professionnelle",
    text: "Séminaires inter- et intra-entreprises certifiés dans des domaines comme les ressources humaines, le juridique, le commercial et le management.",
    image: "/images/formation-entreprise.jpeg",
  },
  {
    title: "Coaching et accompagnement",
    text: "Suivi individualisé de cadres et dirigeants, préparation à la pré-retraite, mentorat et accompagnement entrepreneurial, du business plan à la levée de fonds.",
    image: "/images/evenement-networking.jpeg",
  },
];

// Docs: https://flagcdn.com/
const countries = [
  { name: "Cameroun", code: "cm" },
  { name: "Rwanda", code: "rw" },
  { name: "Sénégal", code: "sn" },
  { name: "Côte d’Ivoire", code: "ci" },
  { name: "Gabon", code: "ga" },
  { name: "Congo", code: "cg" },
  { name: "Kenya", code: "ke" },
  { name: "Bénin", code: "bj" },
  { name: "Maroc", code: "ma" },
];

const team: [string, string, string, string | null, string][] = [
  ["Chief Dr. Jopel Elembe Ngoua", "Directeur général, Strategix Africa", "Expert en management stratégique et développement organisationnel.", "/images/DG.jpeg", "object-top"],
  ["Mr. Hans Elembe Ngoua", "Directeur exécutif", "Spécialiste du développement organisationnel et de la formation.", "/images/MR-HANS.jpeg", "object-top"],
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* ============ HERO ============ */}
        <section className="relative isolate overflow-hidden bg-[#061a34]">
          <div className="absolute inset-0">
            <Image
              src="/images/team/hero.jpg"
              alt=""
              fill
              priority
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#061a34]/95 via-[#061a34]/85 to-[#061a34]/70" />
            <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_15%_-10%,rgba(211,47,60,0.35),transparent_60%)]" />
          </div>

          <div className="container-site relative grid items-center gap-12 py-20 md:grid-cols-[1.1fr_.9fr] md:py-28">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f5a3ac]" />
                Présentation du cabinet
              </span>
              <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Qui est{" "}
                <span className="text-[#f5a3ac]">STRATEGIX AFRICA</span>&nbsp;?
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                Basé à Douala, au Cameroun, STRATEGIX AFRICA est un cabinet panafricain de conseil et de formation en stratégie d’entreprise. Notre signature, <span className="font-semibold text-white">« La stratégie, c’est Stratégix »</span>, exprime notre ambition&nbsp;: rendre la stratégie concrète et accessible aux entreprises et organisations africaines.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Conseil", "Formation", "Coaching"].map((item) => (
                  <span key={item} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
                {[
                  ["9", "Pays d’intervention"],
                  ["47", "Programmes"],
                  ["10+", "Années d’expertise"],
                ].map(([num, label]) => (
                  <div key={label}>
                    <p className="text-3xl font-extrabold text-[#f5a3ac]">{num}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/70">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-[#d32f3c]/15 blur-3xl" />
              <div className="relative grid h-[420px] grid-cols-5 grid-rows-5 gap-3 sm:h-[480px]">
                <div className="col-span-3 row-span-3 overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-slate-950/40">
                  <Image
                    src="/images/team/hero.jpg"
                    alt="Équipe Strategix Africa"
                    width={900}
                    height={900}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-2 row-span-2 overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-slate-950/40">
                  <Image
                    src="/images/DG.jpeg"
                    alt="Chief Dr. Jopel Elembe Ngoua"
                    width={600}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-2 row-span-3 overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-slate-950/40">
                  <Image
                    src="/images/MR-HANS.jpeg"
                    alt="Mr. Hans Elembe Ngoua"
                    width={600}
                    height={900}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-3 row-span-2 relative overflow-hidden rounded-3xl border border-white/10 bg-[#d32f3c]/90 p-5 shadow-2xl shadow-slate-950/40">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Signature</p>
                  <p className="mt-2 text-lg font-extrabold leading-tight text-white">
                    « La stratégie, c’est Stratégix »
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PILLARS ============ */}
        <section className="bg-white py-16">
          <div className="container-site">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f1c9ce] bg-[#fbeaec] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#d32f3c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d32f3c]" />
                Nos domaines d’intervention
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#061a34] sm:text-4xl">
                Trois leviers, une même ambition
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {pillars.map(({ title, text, image }, i) => (
                <article
                  key={title}
                  className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(211,47,60,0.3)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={image}
                      alt={title}
                      width={800}
                      height={500}
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
                    <span className="absolute left-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#d32f3c] text-sm font-extrabold text-white shadow-lg">
                      0{i + 1}
                    </span>
                    <h3 className="absolute bottom-4 left-5 right-5 text-lg font-extrabold text-white drop-shadow">
                      {title}
                    </h3>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-slate-600">{text}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mx-auto mt-12 max-w-4xl text-center text-[15px] leading-relaxed text-slate-600">
              Cette complémentarité nous permet d’intervenir dans la continuité&nbsp;: diagnostiquer les enjeux par le conseil, transmettre les compétences par la formation, puis soutenir leur mise en pratique par le coaching.
            </p>
          </div>
        </section>

        {/* ============ ANCRAGE ============ */}
        <section className="relative overflow-hidden border-y border-slate-100 bg-slate-50 py-16">
          <div className="container-site">
            <div className="grid gap-10 md:grid-cols-[.9fr_1.1fr] md:items-start">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#f1c9ce] bg-[#fbeaec] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#d32f3c]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d32f3c]" />
                  Notre ancrage
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#061a34] sm:text-4xl">
                  Une présence panafricaine
                </h2>
                <p className="mt-4 text-slate-600">
                  Nos séminaires nous conduisent à travailler dans plusieurs pays du continent, au plus près des réalités et des ambitions locales.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {["/images/Côte-d’Ivoire.png", "/images/parner.jpg", "/images/maroc (2).jpg"].map((src, i) => (
                    <div key={i} className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                      <Image src={src} alt="Présence en Afrique" fill className="object-cover transition duration-700 hover:scale-105" />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Pays d’intervention">
                  {countries.map(({ name, code }) => (
                    <li
                      key={name}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-[#e8c1c5] hover:shadow-md"
                    >
                      <span className="relative h-6 w-9 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-slate-900/10">
                        <Image
                          src={`https://flagcdn.com/w80/${code}.png`}
                          alt={`Drapeau ${name}`}
                          width={80}
                          height={53}
                          className="h-full w-full object-cover"
                          unoptimized
                        />
                      </span>
                      <span className="text-sm font-semibold text-[#061a34]">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ VOCATION ============ */}
        <section className="bg-white py-16">
          <div className="container-site grid items-center gap-12 md:grid-cols-2">
            <div className="relative order-2 md:order-1">
              <div className="absolute -inset-3 rounded-3xl bg-[#d32f3c]/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-slate-100 shadow-xl">
                <Image
                  src="/images/vocation.jpg"
                  alt="Stratégie et bien-être des entreprises"
                  width={1000}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-[#d32f3c] px-6 py-5 shadow-2xl sm:block">
                <p className="text-3xl font-extrabold text-white">10+</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Ans d’expertise</p>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f1c9ce] bg-[#fbeaec] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#d32f3c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d32f3c]" />
                Notre vocation
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#061a34] sm:text-4xl">
                Apporter le bien-être aux entreprises
              </h2>
              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-slate-600">
                <p>
                  Savoir ce que l’on veut est essentiel&nbsp;; trouver le chemin pour y parvenir reste souvent difficile. La stratégie aide les organisations à définir leur vision, leur vocation, leurs missions et leurs objectifs.
                </p>
                <p>
                  STRATEGIX AFRICA se tient aux côtés des entreprises et des organisations pour transformer ces enjeux en orientations et en actions concrètes.
                </p>
                <div className="rounded-2xl border-l-4 border-[#d32f3c] bg-[#fbeaec] px-5 py-4">
                  <p className="font-semibold text-[#061a34]">
                    Notre ambition&nbsp;: devenir, dans les dix prochaines années, un pôle d’excellence en stratégie en Afrique.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ VALEURS ============ */}
        <section className="bg-slate-50 py-16">
          <div className="container-site">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f1c9ce] bg-[#fbeaec] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#d32f3c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d32f3c]" />
                Ce qui nous guide
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#061a34] sm:text-4xl">
                Nos valeurs fondamentales
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {values.map(({ title, text, sdg, icon }) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f1c9ce] hover:shadow-[0_20px_40px_-20px_rgba(211,47,60,0.25)]"
                >
                  <SdgIcon number={sdg}>{icon}</SdgIcon>
                  <h3 className="text-xl font-extrabold text-[#182536]">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ EQUIPE ============ */}
        <section className="bg-white py-16">
          <div className="container-site">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f1c9ce] bg-[#fbeaec] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#d32f3c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d32f3c]" />
                Notre équipe
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#061a34] sm:text-4xl">
                Une équipe dédiée à votre croissance
              </h2>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {team.map(([name, role, text, image]) => (
                <article
                  key={name}
                  className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f1c9ce] hover:shadow-[0_24px_48px_-24px_rgba(211,47,60,0.25)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#d8e4e7]">
                    {image ? (
                      <Image
                        src={image}
                        alt={name}
                        width={800}
                        height={600}
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-end bg-[#d8e4e7] p-6 text-3xl font-black text-[#061a34]">
                        {name.split(" ").slice(-1)}
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                  </div>
                  <div className="p-7">
                    <h3 className="text-lg font-extrabold text-[#182536]">{name}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#d32f3c]">
                      {role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section className="relative isolate overflow-hidden bg-[#061a34] py-16">
          <div className="absolute inset-0">
            <Image src="/images/cta-bg.jpg" alt="" fill className="object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#061a34]/95 to-[#061a34]/80" />
            <div className="absolute inset-0 bg-[radial-gradient(700px_400px_at_90%_20%,rgba(211,47,60,0.35),transparent_60%)]" />
          </div>
          <div className="container-site relative">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Travaillons ensemble sur votre stratégie
              </h2>
              <p className="mt-4 text-white/80">
                Un enjeu, un projet, une ambition&nbsp;? Nos équipes vous accompagnent du diagnostic à la mise en œuvre.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#d32f3c] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/30 transition hover:bg-[#b3262f]"
                >
                  Nous contacter
                </a>
                <a
                  href="/formations"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10"
                >
                  Voir nos formations
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}