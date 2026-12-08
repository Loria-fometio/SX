"use client";

import Image from "next/image";
import { useState } from "react";

export type GalleryImage = { src: string; alt: string; caption: string };

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  return <><div className="training-gallery">{images.map((image, index) => <button key={image.src} type="button" className={`gallery-tile reveal-up reveal-delay-${(index % 3) + 1}`} onClick={() => setSelected(image)}><Image src={image.src} alt={image.alt} width={900} height={700} loading="lazy" /><span>{image.caption}</span></button>)}</div>{selected && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={selected.caption} onClick={() => setSelected(null)}><button type="button" aria-label="Fermer" className="gallery-close">×</button><Image src={selected.src} alt={selected.alt} width={1400} height={1000} className="max-h-[85vh] w-auto max-w-[90vw] object-contain" /></div>}</>;
}
