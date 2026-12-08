import Image from "next/image";
import Link from "next/link";

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 text-[#319b86]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

type ServiceSectionProps = {
  slug: string;
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  eyebrow?: string;
  results?: string[];
  audience: string[];
};

export default function ServiceSection({
  title,
  description,
  image,
  reverse,
  eyebrow,
  results,
  audience,
  slug,
}: ServiceSectionProps) {
  return (
    <article className="reveal-up interactive-lift grid items-center gap-10 py-14 md:grid-cols-2 md:gap-14 lg:py-16">

      {/* IMAGE */}
      <div className={reverse ? "md:order-2" : ""}>
        <div className="relative aspect-[1.48] overflow-hidden rounded-xl">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
          />
        </div>
        <Link href={`/services/${slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#0b5a88] transition hover:gap-3">
          Voir le détail <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* CONTENT */}
      <div className={reverse ? "md:order-1" : ""}>

        {eyebrow && (
          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-[#3b8eb2]">
            {eyebrow}
          </p>
        )}

        <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-[#1a2735] sm:text-[28px]">
          {title}
        </h2>

        <p className="body-copy mt-5 text-sm">
          {description}
        </p>

        {results && (
          <div className="mt-5 space-y-2">
            <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#3b8eb2]">
              Résultats attendus
            </p>

            {results.map((result) => (
              <div
                key={result}
                className="flex items-center gap-2 text-xs text-slate-600"
              >
                <CheckIcon />
                {result}
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-[9px] font-bold uppercase text-slate-500">
            Idéal pour :
          </span>

          {audience.map((item) => (
            <span
              key={item}
              className="rounded-full bg-[#edf5f8] px-3 py-1 text-[9px] font-bold text-[#2f6f8b]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}