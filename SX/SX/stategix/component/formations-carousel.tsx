"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Formation = {
  title: string;
  text: string;
  duration: string;
  format: string;
  category: string;
  date: string;
  image: string;
  businessUnit?: string;
};

const filters = ["Toutes", "Inter-entreprises", "Intra-entreprises", "Séminaires", "Distanciel", "Tech"];

function matchesFilter(program: Formation, filter: string) {
  if (filter === "Toutes") return true;
  if (filter === "Distanciel") return program.format.includes("Distanciel");
  if (filter === "Tech") return program.category === "IA & Compétences";
  return program.format.startsWith(filter) || (filter === "Séminaires" && program.format.startsWith("Séminaire"));
}

export default function FormationsCarousel({ programs, selectedBusiness }: { programs: Formation[]; selectedBusiness?: string }) {
  const [activeFilter, setActiveFilter] = useState("Toutes");
  const [page, setPage] = useState(0);
  const filteredPrograms = programs.filter((program) => matchesFilter(program, activeFilter));
  const pageCount = Math.max(1, Math.ceil(filteredPrograms.length / 3));

  useEffect(() => {
    if (pageCount < 2) return;
    const timer = window.setInterval(() => setPage((current) => (current + 1) % pageCount), 5000);
    return () => window.clearInterval(timer);
  }, [pageCount]);

  const pagePrograms = filteredPrograms.slice(page * 3, page * 3 + 3);

  return (
    <div className="catalogue-carousel">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setActiveFilter(filter);
                setPage(0);
              }}
              className={`rounded-md px-4 py-2 text-xs font-bold transition ${activeFilter === filter ? "bg-[#061a34] text-white" : "bg-[#f3f1ee] text-[#0b446d] hover:bg-[#e7edf2]"}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {selectedBusiness && (
          <div className="inline-flex items-center rounded-full border border-[#d7e8f5] bg-[#f4f8fb] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#0b446d]">
            Focus : {selectedBusiness}
          </div>
        )}
      </div>

      <div className="formation-carousel-grid" aria-live="polite">
        {pagePrograms.map((program, index) => (
          <article key={program.title} className={`formation-original-card interactive-lift reveal-up reveal-delay-${index + 1}`}>
            <div className="relative h-36 overflow-hidden">
              <Image src={program.image} alt={program.title} width={800} height={420} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061a34]/70 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-lg font-black text-white">
                <span>Formation</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#d7ebff]">{program.date}</span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex gap-2 text-[10px] font-bold text-[#319b86]">
                <span>{program.duration}</span>
                <span>•</span>
                <span>Programme actif</span>
              </div>
              <h2 className="mt-3 text-lg font-extrabold text-[#182536]">{program.title}</h2>
              <p className="body-copy mt-3 text-sm">{program.text}</p>
              <Link href="/diagnostic" className="btn-primary mt-5 w-full">
                S’inscrire
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {Array.from({ length: pageCount }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Page ${index + 1} du catalogue`}
            aria-current={index === page}
            onClick={() => setPage(index)}
            className={`carousel-dot ${index === page ? "carousel-dot-active" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
