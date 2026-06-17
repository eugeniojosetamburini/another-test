import { ReviewCard } from './ReviewCard';

const REVIEWS = [
  {
    name: 'Elena M.',
    text: 'Impeccable taste in every detail. The concierge arranged a private yacht day we’ll never forget.',
    rating: 5,
  },
  {
    name: 'James & Claire R.',
    text: 'Finally a booking experience that matches the property — refined, effortless, and entirely trustworthy.',
    rating: 5,
  },
];

export function GuestReviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading">
      <h2
        id="reviews-heading"
        className="font-display text-2xl tracking-tight mb-6 pb-4 border-b border-border"
      >
        Guest reviews
      </h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {REVIEWS.map((r) => (
          <ReviewCard key={r.name} {...r} />
        ))}
      </div>
    </section>
  );
}
