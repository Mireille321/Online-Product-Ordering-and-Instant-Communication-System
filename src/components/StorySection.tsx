import { Sparkles, Compass, ShieldCheck, Heart } from 'lucide-react';

export default function StorySection() {
  const pillars = [
    {
      icon: <Sparkles className="w-5 h-5 text-primary" />,
      title: 'Ubwiza Buhebuje / Prestige Materials',
      description: 'We procure selected fine nappa hides, velvet lambskin splitting, and organic heavy denim. Synthesizing international couture with Kigali soul.',
    },
    {
      icon: <Compass className="w-5 h-5 text-primary" />,
      title: 'Umuco n’Amateka / Rwandan Artisanship',
      description: 'Every outline guarantees direct employment to skilled local tailors, preserving premium ancestral techniques and celebrating genuine craft traditions.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      title: 'Kwirinda Impimbano / Authenticity Confirmed',
      description: 'Strict 1px spacing precision checks, fully lined silk pockets, and solid luxury hardware make each limited batch exceptionally durable.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 px-4 md:px-16 border-t border-white/5 bg-surface-container-lowest/30 relative overflow-hidden">
      {/* Visual background atmospheric highlights */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#995800]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
        {/* Editorial Text Left block */}
        <div className="lg:col-span-5 space-y-6">
          <span className="font-headline text-[10px] tracking-[0.3em] text-primary uppercase font-bold block">
            Umuhanzi mu Myambarire / OUR HERITAGE
          </span>
          
          <h2 className="font-headline text-3xl md:text-5xl font-bold tracking-tight text-on-surface leading-[1.15]">
            Crafted for Prestige in <span className="text-primary italic">Kigali, Rwanda</span>
          </h2>
          
          <p className="font-body text-sm md:text-base text-on-surface-variant leading-relaxed">
            M&G Fashion was established under a singular vision: to cultivate premium apparel and footwear which celebrates slow fashion, severe quality metrics, and local Rwandan craftsmanship.
          </p>
          
          <p className="font-body text-sm text-on-surface-variant/80 leading-relaxed">
            By rejecting mass-production practices, we ensure that each sneaker and garment receives deliberate touch points, delivering comfortable bespoke silhouettes designed to age beautifully over decades.
          </p>

          <div className="pt-4 border-t border-white/10 flex items-center gap-4">
            <div className="flex -space-x-3">
              <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container font-headline text-xs font-bold flex items-center justify-center border-2 border-[#0b1326]">
                M
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-bright text-primary font-headline text-xs font-bold flex items-center justify-center border-2 border-[#0b1326]">
                G
              </span>
            </div>
            <div>
              <p className="font-headline text-xs font-bold text-on-surface">Mireille & GM Leaders</p>
              <p className="font-body text-[10px] text-on-surface-variant">Chief Tailors & Style Developers</p>
            </div>
          </div>
        </div>

        {/* Pillars / Features Cards Right block */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-5">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="glass-card p-6 md:p-7 rounded-lg relative overflow-hidden group hover:border-primary/40 transition-all"
            >
              {/* Corner ambient glow */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-3xl group-hover:from-primary/10 transition-colors" />
              
              <div className="flex gap-4 items-start relative z-10">
                <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-container/10 group-hover:border-primary/40 transition-colors">
                  {pillar.icon}
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-headline text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
