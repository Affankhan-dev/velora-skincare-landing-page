import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'VELORA feels like a deep breath at the end of a long day — calm, considered, and quietly indulgent.',
    name: 'Sample Testimonial · Concept Copy',
    role: 'Design Review',
  },
  {
    quote:
      'The brand experience is unhurried and intentional. Every detail invites you to slow down and take a moment.',
    name: 'Sample Testimonial · Concept Copy',
    role: 'Brand Study',
  },
  {
    quote:
      'A beautifully restrained concept. The visual language does the talking so the ritual can speak for itself.',
    name: 'Sample Testimonial · Concept Copy',
    role: 'Editorial Review',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="container-editorial">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow">The VELORA Experience</p>
          <h2 className="mt-4 font-serif text-4xl text-forest sm:text-5xl">
            Words from the Community.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className={`reveal reveal-delay-${i + 1} flex h-full flex-col border border-espresso/8 bg-cream p-8`}
            >
              <Quote className="h-6 w-6 text-sage" strokeWidth={1.5} />
              <blockquote className="mt-5 flex-1 font-serif text-lg italic leading-relaxed text-forest">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-espresso/10 pt-4">
                <p className="text-[11px] font-medium uppercase tracking-widest text-espresso/60">
                  {t.name}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-widest2 text-sage-dark">
                  {t.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="reveal mt-8 text-center text-[10px] uppercase tracking-widest text-espresso/40">
          Concept testimonials · VELORA is a fictional demo brand
        </p>
      </div>
    </section>
  );
}
