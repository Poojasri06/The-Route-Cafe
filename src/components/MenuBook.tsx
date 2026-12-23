import { useEffect, useRef, useState } from "react";
import { PageFlip } from "page-flip";

const PAGES = 8; // cover, six menu pages, back cover
const LABELS = ["Front cover", "Veg snacks", "Non-veg snacks", "Sandwich and bread omelette", "Momos", "Mojito and milkshake", "Ice cream and coffee", "Back cover"];

export default function MenuBook() {
  const holder = useRef<HTMLDivElement>(null);
  const flip = useRef<PageFlip | null>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    // page-flip owns this DOM, so it is created outside React.
    const el = document.createElement("div");
    holder.current!.appendChild(el);
    const sheets = Array.from({ length: PAGES }, (_, i) => {
      const d = document.createElement("div");
      d.className = "book-page";
      d.dataset.density = i === 0 || i === PAGES - 1 ? "hard" : "soft";
      const img = new Image();
      img.src = `${import.meta.env.BASE_URL}img/page${i}.jpg`;
      img.alt = LABELS[i];
      img.draggable = false;
      d.appendChild(img);
      return d;
    });
    const book = new PageFlip(el, {
      width: 450, height: 600, size: "stretch" as never,
      minWidth: 260, maxWidth: 480, minHeight: 347, maxHeight: 640,
      showCover: true, maxShadowOpacity: 0.6, flippingTime: 900, mobileScrollSupport: true,
    });
    book.loadFromHTML(sheets);
    book.on("flip", (e) => setPage(e.data as number));
    flip.current = book;
    return () => {
      book.destroy();
      el.remove();
    };
  }, []);

  return (
    <div
      className="book-table" tabIndex={0} aria-label="Menu book. Drag a page corner or use the arrow keys."
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") flip.current?.flipNext();
        if (e.key === "ArrowLeft") flip.current?.flipPrev();
      }}
    >
      <div className={`book-holder ${page === 0 ? "at-front" : page >= PAGES - 1 ? "at-back" : ""}`} ref={holder} />
      <div className="book-arrows">
        <button onClick={() => flip.current?.flipPrev()} disabled={page === 0} aria-label="Previous page">‹</button>
        <button onClick={() => flip.current?.flipNext()} disabled={page >= PAGES - 1} aria-label="Next page">›</button>
      </div>
    </div>
  );
}
