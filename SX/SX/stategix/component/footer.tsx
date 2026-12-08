import Image from "next/image";
import Link from "next/link";
import GoogleTranslate from "./google-translate";

const WHATSAPP_URL = "https://wa.me/237699938854";

const socialLinks = [
  {
    label: "Facebook",
    href: null,
    title: "Profil Facebook non disponible",
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: "LinkedIn",
    href: null,
    title: "Profil LinkedIn non disponible",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/strategix_africa?igsi=ZnE3cnVid3E5b3lr",
    title: "Instagram Strategix Africa",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
      </>
    ),
  },
  {
    label: "WhatsApp",
    href: WHATSAPP_URL,
    title: "Écrire à Strategix Africa sur WhatsApp",
    icon: <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z" />,
  },
] as const;

const services = [
  { label: "Audit stratégique", href: "/services/audit-strategique" },
  { label: "Ingénierie financière", href: "/services/ingenierie-financiere" },
  { label: "Formations & séminaires", href: "/formations" },
  { label: "Coaching 1-on-1", href: "/services/coaching-personnalise" },
  { label: "Diagnostic gratuit", href: "/diagnostic" },
];

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Business units", href: "/business-units" },
  { label: "Événements", href: "/events" },
  { label: "Publications", href: "/publications" },
  { label: "FAQ", href: "#" },
];

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="footer-contact-icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="site-container site-footer-grid">
          {/* Brand */}
          <div className="site-footer-brand">
            <Image src="/images/brand/strategix-logo-white.png" alt="Stratégix - La stratégie, c’est Stratégix" width={1034} height={286} className="site-footer-logo" />
            <p>Expertise internationale pour une réussite continentale : études, formation et conseil stratégique.</p>
            <div className="site-footer-socials">
              {socialLinks.map(({ label, href, title, icon }) => {
                const svg = (
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {icon}
                  </svg>
                );
                return href ? (
                  <a key={label} href={href} title={title} aria-label={title} target="_blank" rel="noreferrer">
                    {svg}
                  </a>
                ) : (
                  <span key={label} title={title} aria-label={title} aria-disabled="true" className="is-disabled">
                    {svg}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="site-footer-title">Services</h4>
            <ul className="site-footer-links">
              {services.map((item) => (
                <li key={item.label}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="site-footer-title">Navigation</h4>
            <ul className="site-footer-links">
              {navigation.map((item) => (
                <li key={item.label}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="site-footer-title">Contact</h4>
            <ul className="site-footer-contact">
              <li>
                <Icon><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></Icon>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">+237 699 93 88 54</a>
              </li>
              <li>
                <Icon><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></Icon>
                <a href="mailto:contact@strategix-africa.com">contact@strategix-africa.com</a>
              </li>
              <li>
                <Icon><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></Icon>
                <span>77, Rue 1.405 Bonéleke Akwa<br />Douala, Cameroun</span>
              </li>
              <li>
                <Icon><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></Icon>
                <span>Lun - Ven : 08h00 - 18h00</span>
              </li>
            </ul>

            <form className="site-footer-newsletter" action="mailto:contact@strategix-africa.com" method="post" encType="text/plain">
              <p className="site-footer-newsletter-kicker">Newsletter</p>
              <p>Recevez nos actualités et annonces de programmes.</p>
              <input type="email" name="email" required placeholder="votre@email.com" aria-label="Votre adresse email" />
              <button type="submit">S&apos;inscrire</button>
            </form>
          </div>
        </div>

        <div className="site-footer-bottom">
          <div className="site-container site-footer-bottom-inner">
            <p>&copy; {new Date().getFullYear()} Strategix Africa. Apporter le bien-être est notre vocation.</p>
            <div className="site-footer-legal">
              <a href="#">Mentions légales</a>
              <a href="#">Confidentialité</a>
              <a href="#">CGU</a>
              <GoogleTranslate />
            </div>
          </div>
        </div>
      </footer>

      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="Discuter avec Strategix Africa sur WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
        </svg>
      </a>
    </>
  );
}
