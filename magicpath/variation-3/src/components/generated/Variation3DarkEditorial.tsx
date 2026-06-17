import { useState } from 'react';
const heroCoastal = "https://storage.googleapis.com/storage.magicpath.ai/component-assets/417782503840047104/417782503840047105/91a6a77d1138d062d8b4a8aa972cfb7a114c222bfe5e03b578570f13c0b52b09.png";
const interiorLounge = "https://storage.googleapis.com/storage.magicpath.ai/component-assets/417782503840047104/417782503840047105/b8de93eb944b8ae7ba9324abbb99d5b77c9b4ad9df9f152835cc0f939d2f19e8.png";
const bedroomSuite = "https://storage.googleapis.com/storage.magicpath.ai/component-assets/417782503840047104/417782503840047105/955ab0853c58450c4a747f739ad94e2456077d6ad21f3a3801c7bde52583ba47.png";
const aerialEstate = "https://storage.googleapis.com/storage.magicpath.ai/component-assets/417782503840047104/417782503840047105/8dac9982c2767e3f9344c73f7593104065aeeb5e53684686ae830c3490524e55.png";
import { BookingWidget } from './BookingWidget';
const STATS = [{
  value: '4',
  label: 'Bedrooms'
}, {
  value: '8',
  label: 'Guests'
}, {
  value: '12m',
  label: 'Infinity pool'
}, {
  value: '24/7',
  label: 'Concierge'
}];
const EXPERTISE = [{
  title: 'Private dining',
  desc: 'Michelin-trained chef for in-villa service, market sourcing, and wine pairings from the estate cellar.',
  image: interiorLounge
}, {
  title: 'Wellness & spa',
  desc: 'In-house treatment room, sauna, and cold plunge — or arrange a private practitioner at your schedule.',
  image: bedroomSuite
}, {
  title: 'Coastal experiences',
  desc: 'Yacht charters, hidden cove picnics, and sommelier-led tours across the Amalfi and Cilento coasts.',
  image: aerialEstate
}];
export const Variation3DarkEditorial = () => {
  const [expandedIdx, setExpandedIdx] = useState(0);
  return <div className="min-h-screen w-full bg-background">
      {/* Light hero — FORMA-inspired */}
      <section className="max-w-6xl mx-auto px-8 pt-12 pb-20">
        <header className="flex items-center justify-between mb-20">
          <span className="font-display text-2xl tracking-tight">Vered</span>
          <nav className="flex gap-8" aria-label="Primary">
            {['About', 'Villa', 'Experience', 'Contact'].map(item => <a key={item} href="#" className="text-xs uppercase tracking-label text-muted-foreground hover:text-foreground transition-colors">
              
                {item}
              </a>)}
          </nav>
        </header>

        <div className="grid lg:grid-cols-2 gap-16 items-end">
          <div>
            <h1 className="font-display text-6xl leading-[1.05] tracking-tight mb-8">
              Vision — <em className="italic font-normal">Precision</em>
            </h1>
            <p className="text-muted-foreground leading-relaxed max-w-md mb-12">
              Villa Serenità is a curated cliffside estate where architectural restraint
              meets the warmth of Italian hospitality. Every detail considered. Nothing
              ornamental.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-12">
              {STATS.map(s => <div key={s.label}>
                  <p className="font-display text-3xl tracking-tight mb-1">{s.value}</p>
                  <p className="text-xs uppercase tracking-label text-muted-foreground">{s.label}</p>
                </div>)}
            </div>

            <BookingWidget className="max-w-md" />
          </div>

          <div className="rounded-[32px] overflow-hidden shadow-luxury aspect-[4/5] max-h-[640px] self-end">
            <img src={heroCoastal} alt="Cliffside villa overlooking the Mediterranean at golden hour" className="w-full h-full object-cover" />
            
          </div>
        </div>
      </section>

      {/* Dark amenities band */}
      <section className="bg-[var(--color-surface-dark)] text-[var(--primary-foreground)] py-20">
        <div className="max-w-6xl mx-auto px-8">
          <p className="text-[10px] uppercase tracking-eyebrow opacity-60 mb-4">Our expertise</p>
          <h2 className="font-display text-4xl tracking-tight mb-12">
            Crafted for the <em className="italic font-normal">discerning</em> traveler
          </h2>

          <div className="space-y-0 border-t border-white/10">
            {EXPERTISE.map((item, idx) => {
            const isOpen = expandedIdx === idx;
            return <div key={item.title} className="border-b border-white/10">
                  <button type="button" onClick={() => setExpandedIdx(isOpen ? -1 : idx)} aria-expanded={isOpen} className="w-full flex items-center justify-between py-6 text-left group">
                    
                    <span className="font-display text-2xl tracking-tight group-hover:opacity-80 transition-opacity">
                      {item.title}
                    </span>
                    <span className="text-2xl font-light opacity-60 w-8 text-center" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <div className="grid md:grid-cols-[1fr_280px] gap-8 pb-8 animate-in fade-in duration-250">
                      <p className="text-sm leading-relaxed opacity-72 max-w-lg">{item.desc}</p>
                      <div className="rounded-2xl overflow-hidden aspect-video md:aspect-auto md:h-40">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      
                      </div>
                    </div>}
                </div>;
          })}
          </div>
        </div>
      </section>

      {/* Feature split panel — Ancient Ritual / Features inspired */}
      <section className="max-w-6xl mx-auto px-8 py-20">
        <div className="rounded-[32px] bg-card shadow-luxury overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-16 flex flex-col justify-center text-center lg:text-left">
              <div className="mb-6">
                <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground mb-3">
                  Amenities
                </p>
                <div className="w-8 h-px bg-border mx-auto lg:mx-0" />
              </div>
              <h2 className="font-display text-3xl tracking-tight mb-6">Features</h2>
              <div className="w-24 h-24 rounded-2xl overflow-hidden mx-auto lg:mx-0 mb-6 shadow-sm">
                <img src={interiorLounge} alt="" className="w-full h-full object-cover" />
              </div>
              <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto lg:mx-0">
                Heated infinity pool, private chef&apos;s kitchen, wine cellar, spa suite,
                and a dedicated concierge team — all included in your stay.
              </p>
            </div>
            <div className="min-h-[320px] lg:min-h-[480px]">
              <img src={interiorLounge} alt="Luxury lounge with fireplace and designer furniture" className="w-full h-full object-cover" />
              
            </div>
          </div>
        </div>
      </section>

      {/* Dark footer CTA */}
      <footer className="relative bg-[var(--color-surface-dark)] text-[var(--primary-foreground)] py-24 overflow-hidden">
        <img src={aerialEstate} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative max-w-6xl mx-auto px-8 text-center">
          <h2 className="font-display text-5xl tracking-tight mb-6">
            Shape your escape into <em className="italic font-normal">reality</em>
          </h2>
          <p className="text-sm opacity-72 mb-10 max-w-md mx-auto">
            Concierge-verified properties. Transparent pricing. Effortless reservation.
          </p>
          <button type="button" className="h-12 px-10 rounded-full bg-primary-foreground text-primary text-sm uppercase tracking-label font-medium hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            
            Begin your stay
          </button>
        </div>
      </footer>
    </div>;
};