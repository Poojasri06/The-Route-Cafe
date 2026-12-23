import { cafe } from "../data/cafe";

export const waLink = (text: string) =>
  `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(text)}`;
