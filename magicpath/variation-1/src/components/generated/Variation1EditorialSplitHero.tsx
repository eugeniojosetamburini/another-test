import heroCoastal from '../../../assets/hero-coastal.png';
import interiorLounge from '../../../assets/interior-lounge.png';
import bedroomSuite from '../../../assets/bedroom-suite.png';
import { BookingWidget } from './BookingWidget';

const NAV = ['Villa', 'Experience', 'Amenities', 'Connect'];

export const Variation1EditorialSplitHero = () => {
  return (
    <div className="min-h-screen w-full bg-background">
      {/* Background atmosphere */}
      <div className="fixed inset-0 -z-10">
        <img
          src={heroCoastal}
          alt=""
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-background/75 backdrop-blur-sm" />
      </div>

      <div className="w-full max-w-6xl mx-auto px-8 py-8">
        {/* Navigation */}
        <header className="flex items-center justify-between mb-16">
          <nav className="flex gap-8" aria-label="Primary">
            {NAV.slice(0, 2).map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs uppercase tracking-label font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <span className="font-display text-2xl tracking-tight">Vered</span>
          <nav className="flex gap-8" aria-label="Secondary">
            {NAV.slice(2).map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs uppercase tracking-label font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </header>

        {/* Floating split card — Aloha-inspired */}
        <div className="rounded-[32px] bg-card shadow-luxury overflow-hidden">
          <div className="grid lg:grid-cols-[340px_1fr] min-h-[640px]">
            {/* Left feature card */}
            <div className="relative m-6 mr-0 rounded-3xl overflow-hidden min-h-[280px] lg:min-h-0">
              <img
                src={interiorLounge}
                alt="Stone lounge with fireplace and designer seating"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-[10px] uppercase tracking-eyebrow mb-3 opacity-80">
                  Amalfi Coast · Italy
                </p>
                <h2 className="font-display text-3xl leading-tight tracking-tight mb-4">
                  Where the sea meets <em className="not-italic font-normal italic">stone</em>
                </h2>
                <button
                  type="button"
                  className="h-10 px-6 rounded-full border border-white/40 text-xs uppercase tracking-label hover:bg-white/10 transition-colors"
                >
                  View gallery
                </button>
              </div>
            </div>

            {/* Right content */}
            <div className="flex flex-col p-8 lg:p-12 lg:pl-10">
              <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground mb-4">
                Private villa · Sleeps 8
              </p>
              <h1 className="font-display text-5xl leading-[1.1] tracking-tight mb-6">
                Villa Serenità
              </h1>
              <p className="text-muted-foreground leading-relaxed max-w-md mb-10">
                A cliffside retreat curated for discerning travelers — infinity pool,
                private chef, and uninterrupted Mediterranean views.
              </p>

              {/* Oval hero image */}
              <div className="flex justify-center mb-10">
                <div className="relative w-48 h-64 rounded-[999px] overflow-hidden shadow-luxury">
                  <img
                    src={bedroomSuite}
                    alt="Master suite with ocean views"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="flex justify-center gap-3 mb-10">
                {[interiorLounge, bedroomSuite, heroCoastal].map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`View photo ${i + 1}`}
                    className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${i === 1 ? 'border-primary scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              <BookingWidget compact className="max-w-sm mx-auto w-full" />
            </div>
          </div>
        </div>

        {/* Experience strip */}
        <section className="mt-20 grid sm:grid-cols-3 gap-8 text-center">
          {[
            { n: '01', title: 'Arrival', desc: 'Private transfer from Naples or Positano' },
            { n: '02', title: 'Experience', desc: 'Chef-prepared dinners & wine pairings' },
            { n: '03', title: 'Concierge', desc: 'Yacht charters, sommelier tours, spa' },
          ].map((item) => (
            <div key={item.n} className="space-y-3">
              <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium">
                {item.n}
              </span>
              <h3 className="font-display text-xl tracking-tight">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
