import type { Cart } from "../hooks/useCart";
import MenuBook from "./MenuBook";
import MenuList from "./MenuList";

export default function MenuSection({ cart }: { cart: Cart; onOpenCart: () => void }) {
  return (
    <section className="section" id="menu">
      <div className="container">
        <h2 className="section-title">Our Menu</h2>
        <MenuBook />
        <details className="order-box">
          <summary>Order on WhatsApp</summary>
          <MenuList cart={cart} />
        </details>
      </div>
    </section>
  );
}
