"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Testimonial = {
  image: string;
  name: string;
  role: string;
  quote: string;
};

export default function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (testimonials.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  const testimonial = testimonials[activeIndex];

  return (
    <div className="testimonial-carousel" aria-roledescription="carousel" aria-label="Témoignages clients">
      <article className="testimonial-slide" aria-live="polite">
        <div className="testimonial-visual">
          <Image src={testimonial.image} alt={`Portrait de ${testimonial.name}`} width={720} height={520} className="testimonial-image" priority={activeIndex === 0} />
        </div>
        <div className="testimonial-copy">
          <span className="testimonial-quote-mark" aria-hidden="true">“</span>
          <p className="testimonial-quote">{testimonial.quote}</p>
          <div className="testimonial-meta"><strong>{testimonial.name}</strong><span>{testimonial.role}</span></div>
        </div>
      </article>
      <div className="testimonial-controls">
        <button type="button" onClick={() => setActiveIndex((activeIndex - 1 + testimonials.length) % testimonials.length)} aria-label="Témoignage précédent" className="testimonial-arrow">←</button>
        <div className="testimonial-dots" role="tablist" aria-label="Choisir un témoignage">
          {testimonials.map((item, index) => <button key={item.name} type="button" role="tab" aria-selected={activeIndex === index} aria-label={`Afficher le témoignage de ${item.name}`} onClick={() => setActiveIndex(index)} className={`carousel-dot ${activeIndex === index ? "carousel-dot-active" : ""}`} />)}
        </div>
        <button type="button" onClick={() => setActiveIndex((activeIndex + 1) % testimonials.length)} aria-label="Témoignage suivant" className="testimonial-arrow">→</button>
      </div>
    </div>
  );
}
