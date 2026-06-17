import { SimilarStayCard, type SimilarStay } from './SimilarStayCard';

const STAYS: SimilarStay[] = [
  {
    id: 'villa-azzurra',
    location: 'Positano, Italy',
    description: 'Sea views',
    dates: 'Jul 2 – 7',
    price: 2800,
    rating: 4.98,
    image: '/assets/hero-coastal.png',
    alt: 'Cliffside villa with panoramic Mediterranean views',
  },
  {
    id: 'casa-del-mare',
    location: 'Ravello, Italy',
    description: 'Terraced gardens',
    dates: 'Aug 14 – 19',
    price: 3200,
    rating: 4.96,
    image: '/assets/aerial-estate.png',
    alt: 'Estate overlooking the Amalfi coastline',
  },
  {
    id: 'palazzo-bianco',
    location: 'Amalfi, Italy',
    description: 'Historic interiors',
    dates: 'Sep 1 – 6',
    price: 2400,
    rating: 4.94,
    image: '/assets/interior-lounge.png',
    alt: 'Restored palazzo with designer furnishings',
  },
  {
    id: 'villa-monti',
    location: 'Praiano, Italy',
    description: 'Mountain and sea views',
    dates: 'Oct 5 – 10',
    price: 1950,
    rating: 4.92,
    image: '/assets/bedroom-suite.png',
    alt: 'Suite with views of the coast and hills',
  },
];

export function SimilarStays() {
  return (
    <section
      id="similar-stays"
      aria-labelledby="similar-stays-heading"
      className="max-w-6xl mx-auto px-8 py-20 border-t border-border"
    >
      <h2
        id="similar-stays-heading"
        className="font-display text-3xl lg:text-4xl tracking-tight mb-10"
      >
        You may also like these stays
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STAYS.map((stay) => (
          <SimilarStayCard key={stay.id} stay={stay} />
        ))}
      </div>
    </section>
  );
}
