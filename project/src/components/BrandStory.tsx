import { ArrowRight } from 'lucide-react';

export default function BrandStory() {
  return (
    <section id="philosophy" className="bg-ivory py-20 sm:py-28">
      <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <div className="reveal relative">
          <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
            <img
              src="https://images.pexels.com/photos/4841252/pexels-photo-4841252.jpeg?auto=compress&cs=tinysrgb&w=1100"
              alt="Flat lay of skincare bottles and jars with natural stones on a soft background."
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Text */}
        <div className="reveal reveal-delay-1 lg:pl-4">
          <p className="eyebrow">The VELORA Philosophy</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-forest sm:text-5xl">
            Beauty, Without the Noise.
          </h2>

          <p className="mt-6 text-[15px] leading-relaxed text-espresso/80">
            We believe a skincare ritual can be simple, considered, and personal. VELORA is
            an exploration of thoughtful essentials, quiet design, and the beauty of making
            space for yourself.
          </p>

          <p className="mt-4 text-[15px] leading-relaxed text-espresso/70">
            Every detail in the VELORA concept is guided by a simple idea: everyday care
            deserves an exceptional experience.
          </p>

          <a href="#ingredients" className="btn-secondary mt-9">
            Explore Our Philosophy
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
