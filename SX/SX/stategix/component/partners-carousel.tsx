import AutoCarousel from "./auto-carousel";

export type Partner = { name: string; logo?: string };

export default function PartnersCarousel({ partners }: { partners: Partner[] }) {
  return (
    <AutoCarousel
      label="Partenaires de Strategix Africa"
      cardClassName="partners-carousel-card"
      items={partners.map((partner) => (
        <div key={partner.name} className="partner-card-inner" title={partner.name}>
          {partner.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={partner.logo} alt={`Logo ${partner.name}`} className="partner-logo" loading="lazy" />
          ) : (
            <span className="partner-initials" aria-hidden="true">
              {partner.name
                .split(/\s+/)
                .filter((w) => w.length > 2 && w[0] === w[0].toUpperCase())
                .slice(0, 3)
                .map((w) => w[0])
                .join("")}
            </span>
          )}
          {!partner.logo && <span className="partner-name">{partner.name}</span>}
        </div>
      ))}
    />
  );
}
