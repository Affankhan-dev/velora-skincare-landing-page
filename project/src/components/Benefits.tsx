import { Leaf, Sparkles, Compass, Minimize2 } from 'lucide-react';

const benefits = [
  {
    icon: Leaf,
    title: 'Considered Essentials',
    description: 'A focused collection concept built around everyday skincare rituals.',
  },
  {
    icon: Sparkles,
    title: 'A Refined Experience',
    description: 'A visual identity inspired by calm, clarity, and thoughtful details.',
  },
  {
    icon: Compass,
    title: 'Designed with Intention',
    description: 'Every element of the experience has a clear purpose.',
  },
  {
    icon: Minimize2,
    title: 'Less Visual Noise',
    description: 'A clean, uncluttered approach to product discovery.',
  },
];

export default function Benefits() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="container-editorial">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl text-forest sm:text-5xl">Thoughtfully Considered.</h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className={`reveal reveal-delay-${i + 1} text-center sm:text-left`}>
                <div className="flex justify-center sm:justify-start">
                  <div className="flex h-12 w-12 items-center justify-center border border-forest/15 rounded-full transition-colors duration-500 hover:border-sage hover:bg-sage/10">
                    <Icon className="h-5 w-5 text-forest" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="mt-5 font-serif text-xl text-forest">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-espresso/70">{b.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
