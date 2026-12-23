import { useState } from "react";
import { cafe } from "../data/cafe";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#reserve", label: "Reserve" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Visit" },
];

export default function Header({ count, onCart }: { count: number; onCart: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><img src={`${import.meta.env.BASE_URL}img/mark.png`} alt="" width={30} /></span>
          {cafe.name}
        </a>

        <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="btn btn-cart" onClick={onCart} aria-label={`Open cart, ${count} items`}>
            🛒 <span className={`cart-count ${count ? "bump" : ""}`} key={count}>{count}</span>
          </button>
          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
