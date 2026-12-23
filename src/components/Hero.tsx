import { useEffect, useRef, useState } from "react";
import { cafe } from "../data/cafe";
import { items, rupee } from "../data/menu";
import { useMediaQuery } from "../hooks/useMediaQuery";
import HeroScene, { dishes, wrap } from "./HeroScene";

export default function Hero() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(reduced);
  const target = useRef<number | null>(null); // where the plate is heading after a click

  useEffect(() => setPaused(reduced), [reduced]);

  // Name and price always come from the menu.
  const item = items.find((i) => i.id === dishes[selected].id)!;
  const move = (by: number) => {
    const next = (target.current ?? selected) + by;
    target.current = next;
    setSelected(wrap(next));
  };

  return (
    <section className="hero" id="top">
      <HeroScene paused={paused} target={target} onSelect={setSelected} />

      <div className="hero-copy">
        <h1>{cafe.tagline}</h1>
        <p>{cafe.intro}</p>
        <div className="hero-actions">
          <a className="hero-btn primary" href="#menu">See Menu</a>
          <a className="hero-btn secondary" href="#reserve">Reserve a Table</a>
        </div>
      </div>

      <div className="spotlight" role="group" aria-label="Featured dishes">
        <div className="spotlight-text" key={item.id} aria-live={paused ? "polite" : "off"}>
          <span>Freshly Prepared</span>
          <strong>{item.name}</strong>
          <b>{rupee(item.price)}</b>
        </div>
        <div className="spotlight-controls">
          <button onClick={() => move(-1)} aria-label="Previous dish">‹</button>
          <button onClick={() => setPaused(!paused)}>{paused ? "Resume" : "Pause"}</button>
          <button onClick={() => move(1)} aria-label="Next dish">›</button>
        </div>
      </div>
    </section>
  );
}
