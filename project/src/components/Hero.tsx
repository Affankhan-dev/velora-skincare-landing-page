import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ivory">
      <div className="container-editorial grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Text column */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <p className="eyebrow animate-fade-up">The Art of Everyday Skincare</p>

          <h1
            className="mt-6 font-serif text-[2.75rem] leading-[1.05] text-forest sm:text-6xl lg:text-[4.25rem] animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            Your Skin.
            <br />
            Your Ritual.
            <br />
            <span className="italic text-sage-dark">Your Radiance.</span>
          </h1>

          <p
            className="mt-7 max-w-md text-[15px] leading-relaxed text-espresso/80 animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            Discover thoughtfully curated skincare essentials designed to make every moment
            of your routine feel exceptional.
          </p>

          <div
            className="mt-9 flex flex-col gap-3 animate-fade-up sm:flex-row sm:gap-4"
            style={{ animationDelay: '0.3s' }}
          >
            <a href="#collection" className="btn-primary">
              Explore the Collection
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a href="#philosophy" className="btn-secondary">
              Discover Our Philosophy
            </a>
          </div>

          <p
            className="mt-10 text-[10px] font-medium uppercase tracking-widest2 text-espresso/50 animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            The Velora Essentials · Collection 01
          </p>
        </div>

        {/* Image column */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/5] lg:aspect-[4/4.6]">
            <img
              src="https://images.pexels.com/photos/8101529/pexels-photo-8101529.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Minimalist skincare serum dropper bottle in soft directional sunlight with artistic shadows."
              className="h-full w-full animate-scale-in object-cover"
              fetchPriority="high"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/10 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
