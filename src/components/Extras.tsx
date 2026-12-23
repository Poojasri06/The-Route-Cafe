import { useEffect, useState } from "react";
import { cafe, mapOpenUrl } from "../data/cafe";
import { rupee } from "../data/menu";

// Matches cafe.hours (9 AM to 9 PM daily), always in Indian time. Update both together.
const isOpen = () => {
  const h = (new Date().getUTCHours() + 5.5 + new Date().getUTCMinutes() / 60) % 24;
  return h >= 9 && h < 21;
};

const perks = [
  ["💆", "Massage chairs"], ["🅿️", "Ample parking"], ["🚻", "Clean restrooms"], ["⏱️", "Served in 5–7 minutes"],
];

export default function Extras() {
  const [open, setOpen] = useState(isOpen);
  useEffect(() => {
    const t = setInterval(() => setOpen(isOpen()), 60000);
    return () => clearInterval(t);
  }, []);
  const s = cafe.todaysSpecial;

  return (
    <section className="extras" aria-label="Plan your stop">
      <div className="container">
        <div className="extras-row">
          <div>
            <h2 className={open ? "status open" : "status"}>{open ? "Open now" : "Closed now"}</h2>
            <p>Every day, {cafe.hours[0].time}</p>
          </div>
          <div>
            <h2>Today’s special</h2>
            <p>{s.name}, {rupee(s.price)}. {s.note}</p>
          </div>
          <div className="extras-actions">
            <a className="btn btn-primary" href={mapOpenUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
            <a className="btn btn-ghost" href={`https://wa.me/${cafe.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
        <ul className="perks">
          {perks.map(([icon, label]) => (
            <li key={label}><span aria-hidden="true">{icon}</span> {label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
