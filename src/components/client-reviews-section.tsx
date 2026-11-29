import { clientReviews, initials } from "./client-reviews-data";
import { imageDimensions } from "@/lib/image-dimensions";

function ReviewCard({ review }: { review: (typeof clientReviews)[number] }) {
  return (
    <figure className="review-card">
      <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote className="review-quote">“{review.quote}”</blockquote>
      <figcaption className="review-person">
        {review.photo ? (
          <img className="review-avatar review-avatar-photo" src={review.photo} alt="" {...imageDimensions(review.photo)} aria-hidden="true" loading="eager" decoding="async" />
        ) : (
          <span className="review-avatar" aria-hidden="true">{initials(review.name)}</span>
        )}
        <span className="review-meta">
          <span className="review-name">{review.name}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function ClientReviewsSection() {
  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <p className="reviews-eyebrow">WHAT CLIENTS SAY</p>
      <h2 id="reviews-heading" className="reviews-heading">RESULTS THAT SPEAK LOUDER.<br />THAN PROMISES.</h2>
      <div className="reviews-viewport">
        <div className="reviews-track">
          {[0, 1].map((copy) => (
            <div className="reviews-sequence" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {clientReviews.map((r) => <ReviewCard key={r.name} review={r} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
