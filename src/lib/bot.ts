import { cafe, mapOpenUrl } from "../data/cafe";
import { categories, items, rupee } from "../data/menu";
import { waLink } from "./whatsapp";

export type BotReply = { text: string; link?: { label: string; href: string } };

type Rule = { test: RegExp; answer: () => BotReply };

const hoursText = () => cafe.hours.map((h) => `${h.days}: ${h.time}`).join("\n");

// Rule-based assistant: runs fully in the browser, free, and never breaks.
// To upgrade to a real AI model later, replace reply() with a call to a small
// server function (keep API keys off the website). See README.
const rules: Rule[] = [
  {
    test: /\b(hi|hello|hey|vanakkam|hola)\b/i,
    answer: () => ({
      text: `Hi! Welcome to ${cafe.name}. I can help with the menu, opening hours, directions, orders and table bookings. What would you like?`,
    }),
  },
  {
    test: /(hour|open|close|timing|time)/i,
    answer: () => ({ text: `We're open:\n${hoursText()}` }),
  },
  {
    test: /(where|location|address|direction|map|reach|toll)/i,
    answer: () => ({
      text: `You'll find us at ${cafe.address}`,
      link: { label: "Open in Google Maps", href: mapOpenUrl },
    }),
  },
  {
    test: /(reserv|book|table|seat)/i,
    answer: () => ({
      text: "You can book a table from the Reserve section. Fill in the form and it opens in WhatsApp for quick confirmation.",
      link: { label: "Go to reservations", href: "#reserve" },
    }),
  },
  {
    test: /(order|deliver|takeaway|take away|parcel|pickup|pick up)/i,
    answer: () => ({
      text: "Add items from the menu to your cart and tap Order on WhatsApp. Your order goes straight to the cafe.",
      link: { label: "Browse the menu", href: "#menu" },
    }),
  },
  {
    test: /(veg|vegetarian)/i,
    answer: () => {
      const veg = items.filter((i) => i.veg).length;
      return {
        text: `Plenty for vegetarians. ${veg} of our ${items.length} items are vegetarian, and you can use the "Veg only" switch on the menu.`,
        link: { label: "See the menu", href: "#menu" },
      };
    },
  },
  {
    test: /(price|cost|menu|how much|rate|popular|best|recommend)/i,
    answer: () => {
      const popular = items.filter((i) => i.popular).map((i) => `${i.name} (${rupee(i.price)})`);
      return {
        text: `Our menu has ${categories.join(", ")}. Popular picks: ${popular.join(", ")}.`,
        link: { label: "View full menu", href: "#menu" },
      };
    },
  },
  {
    test: /(phone|call|contact|whatsapp|number|talk)/i,
    answer: () => ({
      text: "You can message the cafe directly on WhatsApp.",
      link: { label: "Chat on WhatsApp", href: waLink(`Hi ${cafe.name}!`) },
    }),
  },
  {
    test: /(thank|thanks|bye)/i,
    answer: () => ({ text: "You're welcome! See you at The Route Cafe. ☕" }),
  },
];

export const quickReplies = ["Opening hours", "Where are you?", "Menu prices", "Book a table"];

export function reply(input: string): BotReply {
  const text = input.trim();
  for (const rule of rules) {
    if (rule.test.test(text)) return rule.answer();
  }
  return {
    text: "I'm not sure about that one. I can help with the menu, hours, directions, orders and bookings, or you can message the cafe directly.",
    link: { label: "Chat on WhatsApp", href: waLink(`Hi ${cafe.name}!`) },
  };
}
