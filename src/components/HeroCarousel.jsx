import React, { useEffect, useState } from "react";
import { Logo, usePrefersReducedMotion } from "./Shared";
import { programmes } from "../Data";

// Three photographs that change automatically with a smooth cross-fade.
// To use final approved photos, overwrite the files in /public/images (same names) or change `image` in Data.jsx.
const slides = [programmes[0], programmes[1], programmes[2]];

const HeroCarousel = () => {
  const reduce = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const playing = !hover && !reduce; // slides pause while the visitor hovers over the photo
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((n) => (n + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="glass rounded-[2rem] p-3 shadow-2xl" role="region" aria-roledescription="carousel" aria-label="Bhavi Craft workshop photographs"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="relative rounded-[1.5rem] overflow-hidden aspect-[16/11] bg-navy">
        {slides.map((s, n) => (
          <img key={s.slug} src={s.image} alt={s.alt} loading={n === 0 ? "eager" : "lazy"} aria-hidden={n !== i}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-in-out motion-reduce:transition-none ${n === i ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"}`}
            style={{ objectPosition: s.slug === "ttt" ? "center 30%" : "center" }} />
        ))}
        <Logo alt="Bhavi Craft" className="absolute left-3 top-3 h-14 w-14 shadow-md" />
        <div className="absolute inset-x-0 bottom-0 p-3 pt-10 flex justify-center bg-gradient-to-t from-navy/60 to-transparent">
          <div className="flex gap-2" role="group" aria-label="Choose photograph">
            {slides.map((s, n) => (
              <button key={s.slug} onClick={() => setI(n)} aria-label={`Show photograph ${n + 1} of ${slides.length}`} aria-current={n === i}
                className={`h-2.5 rounded-full transition-all duration-500 ${n === i ? "w-7 bg-gold" : "w-2.5 bg-white/70 hover:bg-white"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HeroCarousel;
