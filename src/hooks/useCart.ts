import { useCallback, useEffect, useMemo, useState } from "react";
import { items, type MenuItem } from "../data/menu";

const KEY = "route-cafe-cart-v1";

// Reads the saved cart and drops anything invalid or no longer on the menu,
// so old saved data can never break the page.
function load(): Record<string, number> {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (typeof qty === "number" && qty > 0 && items.some((i) => i.id === id)) {
        out[id] = Math.min(Math.floor(qty), 20);
      }
    }
    return out;
  } catch {
    return {};
  }
}

export type CartLine = { item: MenuItem; qty: number };

export function useCart() {
  const [qtys, setQtys] = useState<Record<string, number>>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(qtys));
    } catch {
      /* storage unavailable: the cart still works for this visit */
    }
  }, [qtys]);

  const add = useCallback((id: string) => {
    setQtys((q) => ({ ...q, [id]: Math.min((q[id] ?? 0) + 1, 20) }));
  }, []);

  const remove = useCallback((id: string) => {
    setQtys((q) => {
      const next = { ...q };
      const current = next[id] ?? 0;
      if (current <= 1) delete next[id];
      else next[id] = current - 1;
      return next;
    });
  }, []);

  const clear = useCallback(() => setQtys({}), []);

  const lines: CartLine[] = useMemo(
    () =>
      items
        .filter((i) => qtys[i.id])
        .map((item) => ({ item, qty: qtys[item.id] })),
    [qtys],
  );

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.item.price, 0);

  return { lines, count, total, add, remove, clear, qtyOf: (id: string) => qtys[id] ?? 0 };
}

export type Cart = ReturnType<typeof useCart>;
