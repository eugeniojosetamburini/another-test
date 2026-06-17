import { useState } from 'react';
import heroCoastal from '../../../assets/hero-coastal.png';
import interiorLounge from '../../../assets/interior-lounge.png';
import bedroomSuite from '../../../assets/bedroom-suite.png';
import aerialEstate from '../../../assets/aerial-estate.png';
import courtyardBw from '../../../assets/courtyard-bw.png';
import { BookingWidget } from './BookingWidget';

const ANCHORS = ['Photos', 'Amenities', 'Reviews', 'Location'];
const AMENITIES = [
  { icon: '◆', title: 'Private pool', desc: 'Heated infinity edge, 12m' },
  { icon: '◇', title: 'Concierge', desc: '24/7 dedicated service' },
  { icon: '○', title: 'Chef kitchen', desc: 'Miele appliances, wine cellar' },
  { icon: '△', title: 'Spa suite', desc: 'Sauna, cold plunge, treatment room' },
];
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

export const Variation2ConversionClassic = () => {
  const [activeAnchor, setActiveAnchor] = useState('Photos');
  const [activePhoto, setActivePhoto] = useState(0);
  const photos = [heroCoastal, interiorLounge, bedroomSuite, aerialEstate, courtyardBw];

  return (
    <div className="min-h-screen w-full bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
          <span className="font-display text-xl tracking-tight">Vered</span>
          <nav className="hidden md:flex gap-8" aria-label="Section navigation">
            {ANCHORS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setActiveAnchor(a)}
                className={`text-xs uppercase tracking-label font-medium transition-colors ${activeAnchor === a ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {a}
              </button>
            ))}
          </nav>
          <button
            type="button"
            className="h-9 px-5 rounded-full bg-primary text-primary-foreground text-xs uppercase tracking-label font-medium hover:opacity-90 transition-opacity"
          >
            Reserve
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-8 py-10">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
          {/* Main content */}
          <div className="space-y-10">
            {/* Title block */}
            <div>
              <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground mb-2">
                Verified stay · Amalfi Coast
              </p>
              <h1 className="font-display text-4xl tracking-tight mb-3">
                Villa Serenità
              </h1>
              <p className="text-muted-foreground">
                Entire villa · 4 bedrooms · 8 guests · Private pool
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="font-display text-lg">4.97</span>
                <span className="text-sm text-muted-foreground">· 28 verified reviews</span>
              </div>
            </div>

            {/* Photo gallery */}
            <section id="photos" aria-labelledby="photos-heading">
              <h2 id="photos-heading" className="sr-only">Photos</h2>
              <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-3xl overflow-hidden h-[420px]">
                <button
                  type="button"
                  onClick={() => setActivePhoto(0)}
                  className="col-span-2 row-span-2 relative overflow-hidden group"
                  aria-label="Main photo"
                >
                  <img
                    src={photos[activePhoto]}
                    alt="Villa exterior and pool"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>
                {photos.slice(1, 5).map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActivePhoto(i + 1)}
                    className={`relative overflow-hidden ${activePhoto === i + 1 ? 'ring-2 ring-primary ring-inset' : ''}`}
                    aria-label={`Photo ${i + 2}`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover hover:opacity-90 transition-opacity" />
                  </button>
                ))}
              </div>
            </section>

            {/* Amenities */}
            <section id="amenities" aria-labelledby="amenities-heading">
              <h2 id="amenities-heading" className="font-display text-2xl tracking-tight mb-6 pb-4 border-b border-border">
                Amenities
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {AMENITIES.map((a) => (
                  <div key={a.title} className="flex gap-4">
                    <span className="text-muted-foreground text-lg mt-0.5" aria-hidden="true">{a.icon}</span>
                    <div>
                      <p className="font-medium text-sm">{a.title}</p>
                      <p className="text-sm text-muted-foreground">{a.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Reviews */}
            <section id="reviews" aria-labelledby="reviews-heading">
              <h2 id="reviews-heading" className="font-display text-2xl tracking-tight mb-6 pb-4 border-b border-border">
                Guest reviews
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {REVIEWS.map((r) => (
                  <article key={r.name} className="rounded-2xl bg-card p-6 shadow-sm">
                    <div className="flex items-center gap-1 mb-3" aria-label={`${r.rating} out of 5 stars`}>
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <span key={i} className="text-accent text-sm">★</span>
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
                    <p className="text-xs uppercase tracking-label text-muted-foreground">{r.name}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* Location */}
            <section id="location" aria-labelledby="location-heading">
              <h2 id="location-heading" className="font-display text-2xl tracking-tight mb-4 pb-4 border-b border-border">
                Location
              </h2>
              <p className="text-muted-foreground leading-relaxed max-w-xl">
                Perched above Positano with private gated access. 45 minutes from Naples
                International Airport via pre-arranged transfer.
              </p>
            </section>
          </div>

          {/* Sticky booking widget */}
          <aside className="lg:sticky lg:top-24">
            <BookingWidget />
          </aside>
        </div>
      </div>
    </div>
  );
};
