import { useEffect, useState } from "react";
import { cafe } from "../data/cafe";
import { rupee } from "../data/menu";
import type { Cart } from "../hooks/useCart";
import { waLink } from "../lib/whatsapp";

type Props = { open: boolean; onClose: () => void; cart: Cart };

export default function CartDrawer({ open, onClose, cart }: Props) {
  const [name, setName] = useState("");
  const [type, setType] = useState<"Takeaway" | "Dine-in">("Takeaway");

  const [sent, setSent] = useState("");
  const notify = async () => {
    setSent("Sending to the cafe…");
    const order = { id: crypto.randomUUID(), name: name.trim(), type, lines: cart.lines.map((l) => ({ name: l.item.name, qty: l.qty, price: l.item.price })) };
    const r = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(order), keepalive: true }).catch(() => null);
    setSent(r?.ok ? "The cafe's order screen has your order." : "Please send the WhatsApp message so the cafe gets your order.");
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const ready = cart.lines.length > 0 && name.trim().length > 1;

  const message = [
    `Hi ${cafe.name}! I'd like to place an order:`,
    "",
    ...cart.lines.map((l) => `• ${l.qty} × ${l.item.name} — ${rupee(l.qty * l.item.price)}`),
    "",
    `Total: ${rupee(cart.total)}`,
    `Order type: ${type}`,
    `Name: ${name.trim()}`,
  ].join("\n");

  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside
        className={`drawer ${open ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        aria-hidden={!open}
      >
        <div className="drawer-head">
          <h2>Your Order</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {cart.lines.length === 0 ? (
          <p className="empty">Your cart is empty. Add something tasty from the menu.</p>
        ) : (
          <>
            <ul className="cart-lines">
              {cart.lines.map(({ item, qty }) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <span className="muted">{rupee(item.price)} each</span>
                  </div>
                  <div className="stepper">
                    <button onClick={() => cart.remove(item.id)} aria-label={`Remove one ${item.name}`}>−</button>
                    <span>{qty}</span>
                    <button onClick={() => cart.add(item.id)} aria-label={`Add one ${item.name}`}>+</button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-total">
              <span>Total</span>
              <strong>{rupee(cart.total)}</strong>
            </div>

            <label className="field">
              Your name
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
            </label>

            <div className="field">
              Order type
              <div className="segmented">
                {(["Takeaway", "Dine-in"] as const).map((t) => (
                  <button key={t} className={type === t ? "active" : ""} onClick={() => setType(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <a
              className={`btn btn-wa ${ready ? "" : "disabled"}`}
              href={ready ? waLink(message) : undefined}
              onClick={ready ? notify : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!ready}
            >
              Order on WhatsApp
            </a>
            {sent && <p className="hint" role="status">{sent}</p>}
            {!ready && <p className="hint">Enter your name to continue.</p>}
            <button className="link-btn" onClick={cart.clear}>Clear cart</button>
          </>
        )}
      </aside>
    </>
  );
}
