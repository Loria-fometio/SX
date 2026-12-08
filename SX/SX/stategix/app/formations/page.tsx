import Footer from "../../component/footer";
import Header from "../../component/header";
import AutoCarousel from "../../component/auto-carousel";

type Formation = {
  title: string;
  audience?: string[];
  image?: {
    src: string;
    alt: string;
  };
};

/**
 * Formations Inter-entreprises
 * Séminaires ouverts, organisés dans les principales villes africaines
 * (Douala, Yaoundé, Kribi, Limbé, Kigali, Nairobi, Abidjan, Libreville,
 * Dakar, Cotonou, Brazzaville, Casablanca) ainsi que dans certains hubs
 * internationaux (Dubaï, Kuala Lumpur, Bruxelles).
 */
const formationsInterEntreprises: Formation[] = [
  {
    title: "Le DRH, moteur principal de la réussite et de la durabilité des organisations en Afrique",
    image: {
      src: "/images/formations/inter-01-drh-moteur.jpeg",
      alt: "Équipe RH diversifiée en réunion dans un bureau moderne en Afrique",
    },
  },
  {
    title: "La pratique du crédit management et la gestion des risques financiers",
    image: {
      src: "/images/formations/inter-02-credit-management.jpeg",
      alt: "Équipe financière diversifiée analysant les risques de crédit",
    },
  },
  {
    title: "L'ingénierie de la formation : de l'analyse des besoins à la mesure du ROI compétences",
    image: {
      src: "/images/formations/inter-03-ingenierie-formation.jpeg",
      alt: "Formateur et participants diversifiés en atelier de formation",
    },
  },
  {
    title: "Comment optimiser la communication stratégique de votre organisation en prenant appui sur l'intelligence artificielle ?",
    image: {
      src: "/images/formations/inter-04-communication-ia.jpeg",
      alt: "Équipe diversifiée en réunion de communication stratégique avec IA",
    },
  },
  {
    title: "Pratique de l'arbitrage, de la négociation et de la médiation commerciale à l'ère de l'intelligence artificielle",
    image: {
      src: "/images/formations/inter-05-arbitrage-negociation.jpeg",
      alt: "Professionnels diversifiés en séance de négociation et médiation",
    },
  },
  {
    title: "Comment pulvériser le stress ?",
    image: {
      src: "/images/formations/inter-06-stress.jpeg",
      alt: "Atelier diversifié de gestion du stress en entreprise",
    },
  },
  {
    title: "Comment cultiver les réflexes de l'audit juridique et la bonne pratique de la veille juridique dans votre entreprise ?",
    image: {
      src: "/images/formations/inter-07-audit-juridique.jpeg",
      alt: "Équipe juridique diversifiée en revue de conformité",
    },
  },
  {
    title: "Le responsable de la formation : catalyseur incontournable de la performance de l'entreprise",
    image: {
      src: "/images/formations/inter-08-responsable-formation.jpeg",
      alt: "Responsable formation animant un atelier diversifié",
    },
  },
  {
    title: "Réussir la pratique du management équitable dans les organisations (publiques et privées) en Afrique à l'ère de l'IA",
    image: {
      src: "/images/formations/inter-09-management-equitable.png",
      alt: "Équipe diversifiée en réunion de management équitable en Afrique",
    },
  },
  {
    title: "Techniques de négociation, bonne gestion du stress et du temps, maîtrise de l'analyse transactionnelle et leadership au féminin",
    image: {
      src: "/images/formations/inter-10-leadership-feminin.png",
      alt: "Femmes et hommes diversifiés en atelier de leadership et négociation",
    },
  },
  {
    title: "L'assistante de direction cinq étoiles : de l'exécution au co-pilotage",
    image: {
      src: "/images/formations/inter-11-assistante-direction.jpeg",
      alt: "Assistante de direction diversifiée accompagnant un dirigeant",
    },
  },
  {
    title: "Gestion de l'archivage physique et numérique",
    image: {
      src: "/images/formations/inter-12-archivage.jpeg",
      alt: "Équipe diversifiée en gestion d'archives physiques et numériques",
    },
  },
  {
    title: "La pratique du management et leadership de l'entreprise pour jeunes cadres et dirigeants",
    image: {
      src: "/images/formations/inter-13-jeunes-cadres.jpeg",
      alt: "Jeunes cadres diversifiés en formation au leadership",
    },
  },
  {
    title: "Séminaire stratégique sur le compliance management comme levier de performance et de gestion des risques",
    image: {
      src: "/images/formations/inter-14-compliance.jpeg",
      alt: "Séminaire diversifié sur le compliance management",
    },
  },
  {
    title: "Audit juridique et veille juridique : sécuriser la conformité et anticiper les risques en entreprise",
    image: {
      src: "/images/formations/inter-15-audit-veille.jpeg",
      alt: "Équipe diversifiée en audit juridique et veille",
    },
  },
  {
    title: "Intelligence artificielle en entreprise : maîtriser les enjeux juridiques, la conformité et la sécurité des données",
    image: {
      src: "/images/formations/inter-16-ia-juridique.jpeg",
      alt: "Réunion diversifiée sur l'IA, le droit et la sécurité des données",
    },
  },
  {
    title: "Droit du travail et pratiques managériales : optimiser la gestion juridique des relations professionnelles",
    image: {
      src: "/images/formations/inter-17-droit-travail.jpeg",
      alt: "Équipe RH diversifiée en réunion sur le droit du travail",
    },
  },
  {
    title: "Management participatif et optimisation RH en Afrique : stimuler l'agilité organisationnelle et la performance durable",
    image: {
      src: "/images/formations/inter-18-management-participatif.jpeg",
      alt: "Atelier diversifié de management participatif et RH en Afrique",
    },
  },
];

/**
 * Formations Intra-entreprises
 * Sessions sur mesure, organisées à la demande expresse des entreprises
 * et institutions, sur l'ensemble des thématiques des sciences de gestion.
 */
const formationsIntraEntreprises: Formation[] = [
  {
    title: "L'ingénierie de la formation",
    audience: ["Direction Ressources Humaines", "Responsables de la formation", "Responsables gestion prévisionnelle des emplois"],
    image: {
      src: "/images/formations/intra-01-ingenierie-formation.jpeg",
      alt: "Atelier diversifié d'ingénierie de formation",
    },
  },
  {
    title: "L'excellence communicationnelle en entreprise",
    audience: ["Directeurs Opérationnels", "Managers, chefs de services", "Cadres et Agents"],
    image: {
      src: "/images/formations/intra-02-communication.jpeg",
      alt: "Formation diversifiée en communication d'entreprise",
    },
  },
  {
    title: "Gestion des risques commerciaux et marketing",
    audience: ["Directeurs et cadres de gestion commerciale", "Directeur marketing"],
    image: {
      src: "/images/formations/intra-03-risques-marketing.jpeg",
      alt: "Réunion diversifiée sur les risques marketing",
    },
  },
  {
    title: "Marketing pour non marketistes",
    audience: ["Directeurs et cadres non marketistes"],
    image: {
      src: "/images/formations/intra-04-marketing-non-marketistes.jpeg",
      alt: "Atelier marketing pour non marketistes, équipe diversifiée",
    },
  },
  {
    title: "Management des risques financiers",
    audience: ["Directeurs / cadres comptables et financiers", "Cadres commerciaux", "Cadres de gestion"],
    image: {
      src: "/images/formations/intra-05-risques-financiers.jpeg",
      alt: "Atelier diversifié de gestion des risques financiers",
    },
  },
  {
    title: "L'analyse transactionnelle, outil d'efficacité managériale",
    audience: ["Directeurs généraux", "Chefs de départements", "Chefs de services"],
    image: {
      src: "/images/formations/intra-06-analyse-transactionnelle.jpeg",
      alt: "Formation diversifiée en analyse transactionnelle",
    },
  },
  {
    title: "Les règles d'or du management",
    audience: ["Directeurs et cadres", "Responsables Ressources humaines", "Chefs d'unités / services"],
    image: {
      src: "/images/formations/intra-07-regles-management.jpeg",
      alt: "Atelier diversifié sur les règles d'or du management",
    },
  },
  {
    title: "« Tu seras un (vrai) chef » : formation des cadres dirigeants au management et au leadership",
    audience: ["Cadres toutes activités", "Assistantes de direction / Chefs de bureau"],
    image: {
      src: "/images/formations/intra-08-cadres-dirigeants.jpeg",
      alt: "Cadres dirigeants diversifiés en formation leadership",
    },
  },
  {
    title: "Comment réussir une négociation ? Comment négocier avec les gens difficiles ?",
    audience: ["Directeurs et cadres responsables", "Commerciaux"],
    image: {
      src: "/images/formations/intra-09-negociation-difficile.jpeg",
      alt: "Atelier diversifié de négociation avec personnes difficiles",
    },
  },
  {
    title: "Le management de la qualité totale dans l'entreprise",
    audience: ["Directeurs toutes fonctions", "Responsables QHSE / Cadres techniques", "Responsables Commerciaux / administratifs"],
    image: {
      src: "/images/formations/intra-10-qualite-totale.jpeg",
      alt: "Formation diversifiée en management de la qualité totale",
    },
  },
  {
    title: "Le crédit management et la gestion du risque client dans l'entreprise",
    audience: ["Responsables Financiers et Commerciaux", "Responsables et cadres Juridiques", "Cadres commerciaux et financiers"],
    image: {
      src: "/images/formations/intra-11-credit-risque-client.jpeg",
      alt: "Réunion diversifiée sur le crédit management et risque client",
    },
  },
  {
    title: "Les stratégies de fusions-acquisitions",
    audience: ["Directeurs Généraux", "Cadres juridiques et financiers"],
    image: {
      src: "/images/formations/intra-12-fusions-acquisitions.jpeg",
      alt: "Réunion diversifiée sur les fusions-acquisitions",
    },
  },
  {
    title: "Planification stratégique et management stratégique de l'entreprise",
    audience: ["Directeurs Généraux", "Directeurs et Responsables des départements", "Cadres de direction"],
    image: {
      src: "/images/formations/intra-13-planification-strategique.jpeg",
      alt: "Séance diversifiée de planification stratégique",
    },
  },
  {
    title: "Comment réussir le management des projets dans l'entreprise ?",
    audience: ["Directeurs", "Responsables des départements", "Cadres de direction"],
    image: {
      src: "/images/formations/intra-14-management-projets.jpeg",
      alt: "Atelier diversifié de management de projets",
    },
  },
  {
    title: "Les techniques de recouvrement",
    audience: ["Département juridique", "Responsables de recouvrement", "Cadres commerciaux"],
    image: {
      src: "/images/formations/intra-15-recouvrement.jpeg",
      alt: "Formation diversifiée aux techniques de recouvrement",
    },
  },
  {
    title: "La gestion du risque fiscal et du risque douanier",
    audience: ["Responsables financiers, administratifs, juridiques", "Responsables transit, transport et logistique"],
    image: {
      src: "/images/formations/intra-16-risque-fiscal-douanier.jpeg",
      alt: "Réunion diversifiée sur les risques fiscaux et douaniers",
    },
  },
  {
    title: "Techniques de rédaction et de négociation des contrats",
    audience: ["Directeurs Juridiques", "Cadres et Responsables Juridiques"],
    image: {
      src: "/images/formations/intra-17-contrats.jpeg",
      alt: "Atelier diversifié de rédaction et négociation de contrats",
    },
  },
  {
    title: "La gestion du stress",
    audience: ["Responsables Ressources Humaines", "Managers et cadres de direction"],
    image: {
      src: "/images/formations/intra-18-gestion-stress.jpeg",
      alt: "Atelier diversifié de gestion du stress",
    },
  },
  {
    title:
      "L'entreprise accueillante : la gestion de l'accueil et de l'attente dans l'entreprise et du protocole au cabinet du Directeur Général",
    audience: ["Assistantes et secrétaires de direction", "Cadres et agents impliqués dans l'accueil"],
    image: {
      src: "/images/formations/intra-19-accueil-protocole.jpeg",
      alt: "Formation diversifiée à l'accueil et au protocole",
    },
  },
  {
    title: "L'appui au management stratégique des patrons par les assistantes et les secrétaires de direction",
    audience: ["Assistantes et secrétaires de direction", "Chargés de missions et d'études"],
    image: {
      src: "/images/formations/intra-20-appui-assistantes.jpeg",
      alt: "Assistantes diversifiées en appui au management stratégique",
    },
  },
  {
    title:
      "Améliorer l'usage des logiciels de bureautique et des nouvelles technologies de l'information et de la communication pour l'efficacité des secrétaires et assistantes",
    audience: ["Assistantes et secrétaires de direction"],
    image: {
      src: "/images/formations/intra-21-bureautique-tic.jpeg",
      alt: "Formation diversifiée en bureautique et TIC",
    },
  },
  {
    title: "La gestion documentaire et l'amélioration de la qualité administrative pour les secrétaires et assistantes de direction",
    audience: ["Assistantes et secrétaires de direction"],
    image: {
      src: "/images/formations/intra-22-gestion-documentaire.jpeg",
      alt: "Atelier diversifié de gestion documentaire",
    },
  },
  {
    title:
      "Comment faire pour vendre plus et mieux par ces temps difficiles ? Les stratégies pour développer son portefeuille clients et sauver son chiffre d'affaires",
    audience: ["Directeurs et Responsables Commerciaux", "Cadres commerciaux et Marketing"],
    image: {
      src: "/images/formations/intra-23-vendre-plus.jpeg",
      alt: "Atelier diversifié de stratégies de vente",
    },
  },
  {
    title: "Le management efficace d'une équipe commerciale et la réussite d'un point de vente ou d'une agence commerciale",
    audience: ["Responsables et cadres commerciaux", "Responsables d'agences et de secteurs"],
    image: {
      src: "/images/formations/intra-24-equipe-commerciale.jpeg",
      alt: "Formation diversifiée au management d'équipe commerciale",
    },
  },
  {
    title: "Introduire l'esprit commercial dans toute l'entreprise pour en faire une entreprise orientée clients",
    audience: ["Directeurs Généraux", "Directeurs", "Responsables Ressources Humaines"],
    image: {
      src: "/images/formations/intra-25-esprit-commercial.jpeg",
      alt: "Atelier diversifié sur l'entreprise orientée clients",
    },
  },
  {
    title: "Le management du changement dans l'entreprise",
    audience: ["Directeurs Généraux", "Directeurs et cadres de direction", "Responsables Ressources Humaines"],
    image: {
      src: "/images/formations/intra-26-management-changement.jpeg",
      alt: "Atelier diversifié de management du changement",
    },
  },
  {
    title: "Comment améliorer et optimiser la gestion prévisionnelle des effectifs et des compétences dans les entreprises ?",
    audience: ["Direction Ressources Humaines", "Responsables gestion prévisionnelle des emplois", "Responsables des départements RH"],
    image: {
      src: "/images/formations/intra-27-gpec.jpeg",
      alt: "Réunion diversifiée sur la GPEC",
    },
  },
  {
    title: "L'évaluation des ressources humaines et la fixation des objectifs SMART",
    audience: ["Les directeurs des unités", "Responsables des départements", "Cadres de direction"],
    image: {
      src: "/images/formations/intra-28-evaluation-rh.jpeg",
      alt: "Atelier diversifié d'évaluation RH et objectifs SMART",
    },
  },
  {
    title: "Comment optimiser la gestion commerciale des grands comptes dans l'entreprise ?",
    audience: ["Directeurs et Responsables Commerciaux", "Cadres commerciaux et Marketing"],
    image: {
      src: "/images/formations/intra-29-grands-comptes.jpeg",
      alt: "Réunion diversifiée sur la gestion des grands comptes",
    },
  },
];

function FormationCard({ index, formation }: { index: number; formation: Formation }) {
  return (
    <article className="formation-card flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md">
      {formation.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <img
            src={formation.image.src}
            alt={formation.image.alt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <span className="formation-number text-sm font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900">
          {formation.title}
        </h3>

        {formation.audience && formation.audience.length > 0 && (
          <ul className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-sm text-slate-600">
            {formation.audience.map((a, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]"
                />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function FormationsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="formations-hero border-b border-slate-100">
          <div className="container-site py-16 sm:py-24">
            <p className="hero-label text-white/80">Catalogue des formations</p>
            <h1 className="display-title mt-4 max-w-3xl text-white">Formations & Programmes</h1>
            <p className="body-copy mt-5 max-w-3xl text-white/85">
              STRATÉGIX AFRICA propose des programmes de formation et d&apos;accompagnement stratégique,
              en inter-entreprises comme en intra-entreprise, pour cadres, dirigeants et équipes en Afrique.
            </p>
          </div>
        </section>

        <section id="formations-inter" className="bg-white py-10 sm:py-14">
          <div className="container-site">
            <div className="max-w-3xl">
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Formations inter-entreprises</p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Nos séminaires ouverts à toutes les entreprises
              </h2>
              <p className="mt-4 text-slate-600">
                STRATÉGIX AFRICA organise des séminaires dans plusieurs villes africaines (Douala, Yaoundé,
                Kribi, Limbé, Kigali, Nairobi, Abidjan, Libreville, Dakar, Cotonou, Brazzaville, Casablanca),
                ainsi que dans certains hubs internationaux (Dubaï, Kuala Lumpur, Bruxelles).
              </p>
            </div>
            <div className="mt-10">
              <AutoCarousel label="Formations inter-entreprises" cardClassName="formation-catalogue-slide" items={formationsInterEntreprises.map((formation, index) => (
                <FormationCard key={formation.title} index={index} formation={formation} />
              ))} />
            </div>
          </div>
        </section>

        <section id="formations-intra" className="bg-slate-50 py-10 sm:py-14">
          <div className="container-site">
            <div className="max-w-3xl">
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Formations intra-entreprises</p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Des sessions sur mesure pour votre organisation
              </h2>
              <p className="mt-4 text-slate-600">
                Le Cabinet organise également des sessions de formation sur mesure, portant sur l&apos;ensemble
                des thématiques des sciences de gestion, à la demande expresse des entreprises et institutions.
              </p>
            </div>
            <div className="mt-10">
              <AutoCarousel label="Formations intra-entreprises" cardClassName="formation-catalogue-slide" items={formationsIntraEntreprises.map((formation, index) => (
                <FormationCard key={formation.title} index={index} formation={formation} />
              ))} />
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}