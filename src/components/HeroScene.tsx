import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";

const img = (file: string) => `${import.meta.env.BASE_URL}hero/${file}.webp`;

// width: share of the plate radius. foot: how far down the picture the dish touches the plate.
export const dishes = [
  { id: "veg-momos", art: "momos", width: 0.72, foot: 0.66, steam: true },
  { id: "chicken-sandwich", art: "sandwich", width: 0.72, foot: 0.64, steam: true },
  { id: "brownie-with-ice-cream", art: "brownie", width: 0.54, foot: 0.76, glint: true },
  { id: "chicken-popcorn", art: "popcorn", width: 0.74, foot: 0.78, steam: true, glint: true },
  { id: "classic-coffee-cold-", art: "coffee", width: 0.26, foot: 0.95, cold: true },
];
const N = dishes.length;
const SECONDS_PER_DISH = 6;
export const wrap = (n: number) => ((n % N) + N) % N;

type Props = { paused: boolean; target: { current: number | null }; onSelect: (i: number) => void };

export default function HeroScene({ paused, target, onSelect }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({ pos: 0, selected: 0, focus: dishes.map((_, i) => (i ? 0 : 1)), paused });
  state.current.paused = paused;

  useEffect(() => {
    const box = stage.current!;
    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      const s = state.current;
      const dt = Math.min(now - last, 250) / 1000;
      last = now;
      if (target.current !== null) {
        s.pos += Math.round((target.current - s.pos) / N) * N;
        s.pos += (target.current - s.pos) * Math.min(1, dt * 3);
        if (Math.abs(target.current - s.pos) < 0.01) { s.pos = target.current; target.current = null; }
      } else if (!s.paused) s.pos += dt / SECONDS_PER_DISH;

      const selected = wrap(Math.round(target.current ?? s.pos));
      if (selected !== s.selected) { s.selected = selected; onSelect(selected); }

      const W = box.clientWidth, H = box.clientHeight, small = W < 800;
      const rx = small ? W * 0.47 : Math.min(W * 0.3, H * 0.62);
      const ry = rx * 0.34, cx = W * (small ? 0.5 : 0.65), cy = H * (small ? 0.68 : 0.67);
      box.style.setProperty("--cx", `${cx}px`);
      box.style.setProperty("--cy", `${cy}px`);
      box.style.setProperty("--rx", `${rx}px`);
      box.style.setProperty("--ry", `${ry}px`);
      plate.current!.style.transform = `rotate(${(-s.pos * 360) / N}deg)`;

      els.current.forEach((el, i) => {
        if (!el) return;
        const d = dishes[i];
        s.focus[i] += ((i === selected ? 1 : 0) - s.focus[i]) * Math.min(1, dt * 3.5);
        const f = s.focus[i];
        const a = Math.PI / 2 + ((i - s.pos) * Math.PI * 2) / N;
        const depth = (Math.sin(a) + 1) / 2; // 0 = back, 1 = front
        const scale = (0.68 + 0.32 * depth) * (0.94 + 0.16 * f);
        const x = cx + Math.cos(a) * rx * 0.7;
        const y = cy + Math.sin(a) * ry * 0.7 - f * ry * 0.08;
        el.style.width = `${d.width * rx}px`;
        el.style.transform = `translate(${x}px, ${y}px) translate(-50%, ${-d.foot * 100}%) scale(${scale})`;
        el.style.zIndex = String(10 + Math.round(depth * 100));
        el.style.setProperty("--focus", f.toFixed(3));
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // A little depth when the pointer moves: the room and the table shift by different amounts.
  const look = (e: PointerEvent<HTMLDivElement>) => {
    if (paused || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
  };

  return (
    <div className={`scene3d ${paused ? "is-paused" : ""}`} ref={stage} onPointerMove={look} role="img"
      aria-label="Momos, sandwich, brownie with ice cream, chicken popcorn and cold coffee on a rotating wooden plate">
      <img className="room" src={img("room")} alt="" />
      <div className="camera">
        <img className="table" src={img("table")} alt="" />
        <div className="plate-rim" />
        <div className="plate">
          <div className="plate-tilt"><div className="plate-wood" ref={plate} style={{ backgroundImage: `url(${img("plate")})` }} /></div>
          <div className="plate-shine" />
        </div>
        {dishes.map((d, i) => (
          <div className="food" key={d.id} ref={(el) => { els.current[i] = el; }}>
            <img className="food-photo" src={img(d.art)} alt="" draggable={false} />
            {d.glint && <span className="glint" style={{ "--shape": `url(${img(d.art)})` } as CSSProperties} />}
            {d.cold && (
              <>
                <img className="drops" src={img("drops")} alt="" />
                {[0, 1, 2].map((n) => <i key={`r${n}`} className="run" />)}
                {[0, 1, 2, 3, 4].map((n) => <i key={`b${n}`} className="bubble-up" />)}
              </>
            )}
            {d.steam && <img className={`vapour vapour-${d.art}`} src={img(`steam-${d.art}`)} alt="" />}
          </div>
        ))}
      </div>
      <div className="daylight" />
    </div>
  );
}
