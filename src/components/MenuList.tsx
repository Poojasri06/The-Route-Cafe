import { useMemo, useState } from "react";
import { categories, items, rupee } from "../data/menu";
import type { Cart } from "../hooks/useCart";

export default function MenuList({ cart }: { cart: Cart }) {
  const [category, setCategory] = useState<string>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (category === "All" || i.category === category) &&
        (!vegOnly || i.veg) &&
        (!q || i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)),
    );
  }, [category, vegOnly, query]);

  return (
    <div>
        <div className="menu-controls">
          <div className="tabs" role="tablist" aria-label="Menu categories">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                className={`tab ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="menu-filters">
            <input
              type="search"
              placeholder="Search the menu…"
              aria-label="Search the menu"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <label className="toggle">
              <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
              Veg only
            </label>
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="empty">Nothing matches your search. Try another word.</p>
        ) : (
          <div className="menu-grid">
            {visible.map((i) => {
              const qty = cart.qtyOf(i.id);
              return (
                <article className="card" key={i.id}>
                  {i.image && <img className="card-art" src={i.image} alt={i.name} loading="lazy" />}
                  <div className="card-body">
                    <div className="card-head">
                      <h3>{i.name}</h3>
                      <span
                        className={`veg-dot ${i.veg ? "veg" : "nonveg"}`}
                        title={i.veg ? "Vegetarian" : "Non-vegetarian"}
                        aria-label={i.veg ? "Vegetarian" : "Non-vegetarian"}
                      />
                    </div>
                    {i.popular && <span className="badge">Popular</span>}
                    <p>{i.desc}</p>
                    <div className="card-foot">
                      <span className="price">{rupee(i.price)}</span>
                      {qty === 0 ? (
                        <button className="btn btn-small" onClick={() => cart.add(i.id)}>
                          Add
                        </button>
                      ) : (
                        <div className="stepper" role="group" aria-label={`Quantity of ${i.name}`}>
                          <button onClick={() => cart.remove(i.id)} aria-label={`Remove one ${i.name}`}>−</button>
                          <span>{qty}</span>
                          <button onClick={() => cart.add(i.id)} aria-label={`Add one ${i.name}`}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
    </div>
  );
}
