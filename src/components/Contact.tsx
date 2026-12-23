import { cafe, mapEmbedUrl, mapOpenUrl } from "../data/cafe";
import { waLink } from "../lib/whatsapp";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <div>
          <h2 className="section-title">Visit Us</h2>
          <p className="section-sub">Right on the Trichy Main Road. Easy to spot, easy to stop.</p>

          <ul className="contact-list">
            <li><strong>Address</strong><span>{cafe.address}</span></li>
            <li>
              <strong>Hours</strong>
              <span>
                {cafe.hours.map((h) => (
                  <span key={h.days} className="block">{h.days}: {h.time}</span>
                ))}
              </span>
            </li>
            <li><strong>Phone</strong><span>{cafe.phoneDisplay}</span></li>
          </ul>

          <div className="hero-cta">
            <a className="btn btn-primary" href={mapOpenUrl} target="_blank" rel="noopener noreferrer">
              Get Directions
            </a>
            <a className="btn btn-wa" href={waLink(`Hi ${cafe.name}!`)} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="map">
          <iframe
            title="Map showing The Route Cafe"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
