import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Extras from "./components/Extras";
import Highlights from "./components/Highlights";
import MenuSection from "./components/MenuSection";
import Reservation from "./components/Reservation";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Chatbot from "./components/Chatbot";
import { useCart } from "./hooks/useCart";

export default function App() {
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Header count={cart.count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Extras />
        <Highlights />
        <MenuSection cart={cart} onOpenCart={() => setCartOpen(true)} />
        <Reservation />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
      <Chatbot />
    </>
  );
}
