import { gallery } from "../data/photos";
import { listingUrl } from "../hooks/useGoogle";

export default function Gallery() {
  return (
    <section className="section dark" id="gallery">
      <div className="container">
        <h2 className="section-title">Inside our cafe</h2>
        <p className="section-sub">Sit back, recharge in the massage chairs, then hit the road.</p>
        <div className="photos">
          {gallery.map((p) => (
            <figure key={p.url}><img src={p.url} alt={p.alt} loading="lazy" /><figcaption>{p.alt}</figcaption></figure>
          ))}
        </div>
        <p><a href={listingUrl} target="_blank" rel="noopener noreferrer">See more on Google Maps</a></p>
      </div>
    </section>
  );
}
