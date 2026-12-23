import { reviews } from "../data/reviews";
import { PLACE_ID } from "../hooks/useGoogle";

// Plain links to Google: no API key, no billing.
const readUrl = `https://search.google.com/local/reviews?placeid=${PLACE_ID}`;
const writeUrl = `https://search.google.com/local/writereview?placeid=${PLACE_ID}`;

export default function Reviews() {
  return (
    <section className="section alt reviews" id="reviews">
      <div className="container">
        <h2 className="section-title">Reviews on Google</h2>
      </div>
      {/* Full screen width. The list is repeated so the loop has no gap. */}
      <div className="marquee">
        <div className="marquee-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {reviews.map((r) => (
                <li key={r.name}>
                  <a href={readUrl} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined}>
                    <span className="review-text">{r.text}</span>
                    <strong>{r.name}</strong>
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="container">
        <p className="review-links">
          <a className="btn btn-primary" href={readUrl} target="_blank" rel="noopener noreferrer">Read our Google reviews</a>
          <a className="btn btn-ghost" href={writeUrl} target="_blank" rel="noopener noreferrer">Write a review</a>
        </p>
      </div>
    </section>
  );
}
