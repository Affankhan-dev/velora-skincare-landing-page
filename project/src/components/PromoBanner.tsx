import { ArrowRight } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Image */}
          <div className="reveal relative lg:col-span-7 lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/11]">
              <img
                src="https://images.pexels.com/photos/6690232/pexels-photo-6690232.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Cosmetic cream jars surrounded by green leaves on a marble surface."
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Champagne accent */}
            <div className="pointer-events-none absolute -bottom-5 -left-5 hidden h-24 w-24 bg-champagne/40 sm:block" />
          </div>

          {/* Text */}
          <div className="reveal reveal-delay-1 lg:col-span-5 lg:order-1">
            <p className="eyebrow">The VELORA Ritual</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-forest sm:text-5xl">
              Make Space for Your Ritual.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-espresso/80">
              Discover a more considered approach to your everyday skincare routine.
            </p>
            <a href="#collection" className="btn-primary mt-9">
              Explore VELORA
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
