"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "../component/footer";
import Header from "../component/header";
import TestimonialsCarousel from "../component/testimonials-carousel";
import PartnersCarousel from "../component/partners-carousel";
import Gallery from "../component/gallery";
import AutoCarousel from "../component/auto-carousel";
import MomentsGlobe from "../component/moments-globe";
import { useLanguage } from "../component/language-provider";

const pillars = [
  { image: "/images/conseil-sx.jpeg", title: "Conseil stratégique", text: "Des stratégies sur mesure pour accélérer vos opérations et votre efficacité.", link: "Voir nos services", href: "/services" },
  { image: "/images/formation-entreprise.jpeg", title: "Formations entreprises et individuelles", text: "Renforcez les compétences de vos équipes avec des parcours orientés résultat.", link: "Explorer les parcours", href: "/formations" },
  { image: "/images/evenement-networking.jpeg", title: "Événements et networking", text: "Participez à nos sommets et masterclasses pour connecter avec des leaders du secteur.", link: "Voir les événements", href: "/#events" },
];

// Client logos live in /public/images/clients. Leave `logo` empty to show the name only.
const partners = [
  { name: "Aéroports du Cameroun", logo: "/images/clients/adc.png" },
  { name: "Port Autonome de Douala", logo: "/images/clients/pad.png" },
  { name: "Société Générale Cameroun", logo: "/images/clients/societe-generale.svg" },
  { name: "Société Nationale des Hydrocarbures", logo: "/images/clients/snh.jpg" },
  { name: "CAMWATER", logo: "/images/clients/camwater.png" },
  { name: "Société Nationale d’Investissement", logo: "/images/clients/sni.png" },
  { name: "Communauté Urbaine de Douala" },
  { name: "Atlantique Assurances" },
  { name: "Feuilles Vertes" },
  { name: "Hemo Services Sarl" },
  { name: "Société Nationale des Transports Urbains du Cameroun" },
  { name: "Société Nationale des Transports Ferroviaires du Cameroun" },
  { name: "Société Nationale des Transports Aériens du Cameroun" },
  { name: "Société Nationale des Transports Maritimes du Cameroun" },
];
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

const testimonials = [
  { image: "/images/team/testimony 1.jpeg", name: "Amina E.", role: "Directrice générale", quote: "Strategix nous a permis de clarifier notre stratégie, d’aligner nos équipes et d’accélérer des décisions qui comptent vraiment." },
  { image: "/images/team/testimony 2.jpeg", name: "Mireille B.", role: "Responsable RH", quote: "Le programme de formation a eu un effet immédiat sur la performance de nos managers et sur la qualité de notre leadership." },
  { image: "/images/team/testimony 3.jpeg", name: "Claudia D.", role: "Fondatrice", quote: "L’accompagnement était à la fois structurant et humain. Nous avons gagné en clarté, en vitesse d’exécution et en confiance." },
  { image: "/images/team/testimony 4.jpeg", name: "Sarah M.", role: "Chief of Staff", quote: "Un cabinet qui sait traduire les enjeux complexes en plans concrets, mesurables et faisables pour l’équipe." },
  { image: "/images/team/testimony 5.jpeg", name: "Nadine K.", role: "Directrice des opérations", quote: "Nous avons retrouvé un cap commun et des rituels de pilotage qui font vraiment avancer les projets." },
  { image: "/images/team/testimony 6.jpeg", name: "David R.", role: "Directeur commercial", quote: "Les ateliers étaient exigeants, concrets et immédiatement utiles à nos équipes sur le terrain." },
  { image: "/images/team/testimony 7.jpeg", name: "Fatou N.", role: "Entrepreneure", quote: "Strategix a transformé une ambition encore floue en plan de croissance réaliste et mobilisateur." },
];

const moments = [
  "/images/seminars/Strategix Photo de famille (1).jpg",
  "/images/seminars/IMG_20260422_082845.jpg",
  "/images/seminars/IMG_20260422_082916.jpg",
  "/images/seminars/IMG_20260422_083812.jpg",
  "/images/seminars/IMG_20260422_091554.jpg",
  "/images/seminars/IMG_20260422_095032.jpg",
  "/images/seminars/IMG_20260422_101631.jpg",
  "/images/seminars/IMG_20260422_142916.jpg",
  "/images/seminars/Strategix Diplo (1).jpg",
  "/images/seminars/Déjeuner (1).jpg",
  "/images/seminars/Déjeuner (2).jpg",
  "/images/seminars/Déjeuner (3).jpg",
  "/images/seminars/Déjeuner (4).jpg",
  "/images/ABOU.jpg",
  "/images/formation-entreprise.jpeg",
  "/images/parner.jpg",
  "/images/evenement-networking.jpeg",
  "/images/seminars/IMG_20260422_082926.jpg",
  "/images/seminars/IMG_20260422_101133.jpg",
  "/images/seminars/Strategix diner 2 (1).jpg",
  "/images/seminars/Stratégix Cessions 2 (1).jpg",
  "/images/seminars/Stratégix photo cession 2 (1).jpg",
  "/images/seminars/IMG_20260422_084149.jpg",
  "/images/seminars/IMG_20260422_084311.jpg",
  "/images/seminars/IMG_20260422_085238.jpg",
  "/images/seminars/IMG_20260422_085342.jpg",
  "/images/seminars/IMG_20260422_090152.jpg",
  "/images/seminars/IMG_20260422_091642.jpg",
  "/images/seminars/IMG_20260422_092014.jpg",
  "/images/seminars/IMG_20260422_093440.jpg",
  "/images/seminars/IMG_20260422_093850.jpg",
  "/images/seminars/IMG_20260422_093956.jpg",
  "/images/seminars/IMG_20260422_094033.jpg",
  "/images/seminars/IMG_20260422_094831.jpg",
  "/images/seminars/IMG_20260422_095108.jpg",
];

export default function Home() {
  const { t, language } = useLanguage();

  const successMetrics = [
    <article key="success-rate"><strong>96%</strong><b>{language === "en" ? "Success rate" : "Taux de réussite"}</b><p>{language === "en" ? "Measurable results for every study and consulting mission." : "Des résultats mesurables pour chaque mission d'étude et de conseil."}</p></article>,
    <article key="participants"><strong>94%</strong><b>{language === "en" ? "Satisfied participants" : "Participants satisfaits"}</b><p>{language === "en" ? "Human and technical support praised by our learners." : "Un accompagnement humain et technique salué par nos apprenants."}</p></article>,
    <article key="recommendations"><strong>80%</strong><b>{language === "en" ? "Recommendation rate" : "Taux de recommandation"}</b><p>{language === "en" ? "Our clients' trust remains our greatest pride." : "La confiance de nos clients reste notre plus grande fierté."}</p></article>,
  ];

  const pillarCards = pillars.map((pillar) => (
    <article key={pillar.title} className="pillar-card">
      <Image src={pillar.image} alt={pillar.title} width={800} height={600} />
      <div>
        <h3>{language === "en" && pillar.title === "Conseil stratégique" ? "Strategic consulting" : pillar.title}</h3>
        <p>{pillar.text}</p>
        <Link href={pillar.href}>{language === "en" ? "Explore" : pillar.link} <span>→</span></Link>
      </div>
    </article>
  ));

  return (
    <>
      <Header />
      <main className="reference-home">
        <section className="reference-hero"><div className="reference-hero-content"><p className="hero-pill">{language === "en" ? "Strategic excellence" : "Excellence stratégique"}</p><h1>{t("heroTitle")}</h1><p>{t("heroText")}</p><div className="reference-actions"><Link href="/diagnostic" className="reference-button reference-button-red">{t("joinUs")} <span>→</span></Link><Link href="/services" className="reference-button reference-button-outline">{t("discoverServices")}</Link><Link href="/about" className="reference-button reference-button-outline">{t("about")} <span>→</span></Link></div></div></section>

        <section className="success-section"><div className="reference-container"><div className="reference-heading"><h2>{t("successHeading")}</h2><span aria-hidden="true" /></div><div className="success-grid">{successMetrics.map((metric) => <div className="success-metric-card" key={metric.key}>{metric}</div>)}</div></div></section>

        <section className="pillars-section"><div className="reference-container"><p className="reference-kicker centered">{language === "en" ? "Choose your path" : "Choisissez votre parcours"}</p><h2 className="section-heading">{t("pathHeading")}</h2><div className="pillars-grid">{pillarCards}</div></div></section>

        <section className="promoter-section"><div className="reference-container promoter-layout"><div className="promoter-image"><Image src="/images/team/PAPA JOPEL.jpg" alt="Chief Dr. Jopel NGOUA-ELEMBE, fondateur et directeur général de Strategix Africa" width={900} height={1100} /></div><div className="promoter-copy"><p className="reference-kicker">Le promoteur</p><h2>Chief Dr. NGOUA-<br />ELEMBE</h2><em>Directeur Général</em><p>Titulaire d&apos;un Ph.D. et fort d&apos;une expertise internationale reconnue, le Dr. Ngoua-Elembe incarne la vision Strategix : une excellence académique au service de l&apos;agilité entrepreneuriale africaine.</p><ul><li>Expert en management stratégique et gouvernance</li><li>Conseiller spécial auprès de plusieurs organisations panafricaines</li><li>Formateur certifié en leadership de haut niveau</li></ul></div></div></section>

        <section className="blockers-section"><div className="reference-container blockers-layout"><article><Image src="/images/team/hero.jpg" alt="Équipe Strategix Africa en réunion stratégique" width={900} height={700} /><p className="reference-kicker">Vos blocages</p><h2>Pourquoi intervenir maintenant</h2><p><strong>Croissance stagnante:</strong> vos activités progressent moins vite que votre potentiel.</p><p><strong>Équipes sous-formées:</strong> manque de méthodes communes et de leadership opérationnel.</p><p><strong>Exécution lente:</strong> les décisions prennent trop de temps à se transformer en résultats.</p></article><div className="method-card"><p className="reference-kicker">Notre réponse</p><h2>Un cadre simple, mesurable et actionnable</h2><p><strong>Diagnostic cible:</strong> clarifier les priorités qui comptent pour votre marge.</p><p><strong>Plan de transformation:</strong> aligner strategy, talents et routines de pilotage.</p><p><strong>Suivi terrain:</strong> mesurer les gains et corriger vite, mission après mission.</p><Link href="/services" className="reference-button reference-button-red">Voir notre méthode</Link></div></div></section>

        <section id="events" className="event-section"><div className="reference-container event-layout"><article className="event-feature"><Image src="/images/seminars/Strategix Diplo (1).jpg" alt="Séminaire international Strategix Africa" width={900} height={700} /><div className="event-details"><div className="event-meta"><span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>26/02/2027</span><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>Maroc, Casablanca</span></div><h2>Séminaire international de haut niveau</h2><p>Le défi du conseil moderne : les nouvelles exigences des marchés et des organisations africaines.</p><Link href="/formations" className="reference-button reference-button-navy">Voir cet événement</Link></div></article><aside><div className="featured-training"><p>Formation à la une</p><h3>Cohorte leadership et pilotage de la performance.</h3><span>Places limitées pour la prochaine session.</span><Link href="/formations">Voir le programme <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg></Link></div><div className="newsletter"><h3>Newsletter</h3><p>Recevez nos études et opportunités de formation.</p><div><input type="email" placeholder="Votre email" aria-label="Votre email" /><button type="button" aria-label="S&apos;inscrire"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4z" /></svg></button></div></div></aside></div></section>

        <section className="partners-section"><div className="reference-container"><p className="reference-kicker centered">Partenaires</p><h2>Ils nous font confiance</h2><p>Des organisations nous font confiance pour accélérer leur performance, structurer leur gouvernance et former leurs leaders.</p><div className="partners-panel"><PartnersCarousel partners={partners} /></div></div></section>

        <section className="testimonials-section"><div className="reference-container"><p className="reference-kicker centered">Témoignages</p><h2 className="section-heading">Ce que nos clients disent</h2><TestimonialsCarousel testimonials={testimonials} /></div></section>

        {/* ======================= MOMENTS (globe + zoom) ======================= */}
        <section className="moments-section">
          <div className="reference-container">
            <p className="reference-kicker centered">En images</p>
            <h2>Nos moments forts</h2>
            <p>
              Faites glisser pour explorer nos événements, formations et sommets à travers l&apos;Afrique.<br />
              Cliquez sur une image pour l&apos;agrandir.
            </p>

            <MomentsGlobe images={moments} />
          </div>

        </section>

        <section className="story-section"><div className="story-card"><p className="reference-kicker">Success story</p><h2>Comment nous avons aidé un groupe multi-sites à augmenter sa performance de 37% en 9 mois</h2><p>En combinant audit opérationnel, coaching de comité de direction et formation des managers, nous avons réduit les pertes de temps, augmenté la qualité d&apos;exécution et structuré un pilotage hebdomadaire robuste.</p><blockquote>Strategix Africa nous a donné un cadre concret pour convertir nos ambitions en résultats mesurables.</blockquote></div></section>

        <section id="contact" className="reference-cta">
          <h2>{language === "en" ? "Ready to transform your business trajectory?" : "Prêt à transformer votre trajectoire business ?"}</h2>
          <p>{language === "en" ? "Let's schedule a conversation to identify the fastest levers to activate in your context." : "Planifions un échange de cadrage pour identifier les leviers les plus rapides à activer dans votre contexte."}</p>
          <Link href="/diagnostic" className="reference-button reference-button-red">{language === "en" ? "Start an assessment" : "Démarrer un diagnostic"}</Link>
          <Link href="/services" className="reference-button reference-button-outline">{language === "en" ? "Our expertise" : "Voir nos expertises"}</Link>
          <h2 className="vocation-title">{language === "en" ? "Well-being is our vocation." : "Apporter le bien-être est notre vocation."}</h2>
          <p>{language === "en" ? "From Douala to Kigali, Abidjan to Dakar, Strategix Africa delivers locally relevant and globally solid growth solutions across the continent." : "De Douala à Kigali, d'Abidjan à Dakar, Strategix Africa rayonne sur le continent pour déployer des solutions de croissance localement pertinentes et globalement solides."}</p>
          <AutoCarousel
            label={language === "en" ? "Countries where we work" : "Pays où nous intervenons"}
            cardClassName="country-carousel-slide"
            items={countries.map(({ name, code }) => (
              <div className="country-flag-card" key={code}>
                <Image src={`https://flagcdn.com/w80/${code}.png`} alt={code === "ci" ? "Drapeau de la Côte d’Ivoire" : `Drapeau du ${name}`} width={80} height={60} className="h-5 w-7 rounded-sm object-cover" />
                <b>{name}</b>
              </div>
            ))}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}