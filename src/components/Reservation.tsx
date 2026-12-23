import { useState } from "react";
import { cafe } from "../data/cafe";
import { waLink } from "../lib/whatsapp";

const today = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export default function Reservation() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", guests: "2", note: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Hi ${cafe.name}! I'd like to reserve a table:`,
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      `Guests: ${form.guests}`,
      form.note.trim() ? `Note: ${form.note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section alt" id="reserve">
      <div className="container reserve-grid">
        <div>
          <h2 className="section-title">Reserve a Table</h2>
          <p className="section-sub">
            Travelling with family or friends? Book ahead and we'll keep a table ready for you.
          </p>
          <p className="muted">Your request opens in WhatsApp so the cafe can confirm quickly.</p>
          <img className="side-photo" src={`${import.meta.env.BASE_URL}img/photos/entrance.jpg`} alt="Table facing the counter" loading="lazy" />
        </div>

        <form className="form" onSubmit={submit}>
          <label className="field">
            Name
            <input required minLength={2} value={form.name} onChange={set("name")} autoComplete="name" />
          </label>
          <label className="field">
            Phone
            <input required type="tel" inputMode="tel" pattern="[0-9+ ]{10,15}" title="Enter a valid phone number" value={form.phone} onChange={set("phone")} autoComplete="tel" />
          </label>
          <div className="row">
            <label className="field">
              Date
              <input required type="date" min={today()} value={form.date} onChange={set("date")} />
            </label>
            <label className="field">
              Time
              <input required type="time" value={form.time} onChange={set("time")} />
            </label>
          </div>
          <label className="field">
            Guests
            <select value={form.guests} onChange={set("guests")}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Special request (optional)
            <textarea rows={3} value={form.note} onChange={set("note")} />
          </label>
          <button className="btn btn-wa" type="submit">Send request on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
