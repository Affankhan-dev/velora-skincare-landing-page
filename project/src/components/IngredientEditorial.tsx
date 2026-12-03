const features = [
  {
    title: 'Botanical Leaves & Natural Textures',
    image:
      'https://images.pexels.com/photos/11972272/pexels-photo-11972272.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Lush green foliage with textured leaves, a study in natural texture.',
    caption: 'Natural Inspiration',
  },
  {
    title: 'Glass & Stone Textures',
    image:
      'https://images.pexels.com/photos/4841286/pexels-photo-4841286.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Skincare bottles and jars arranged with natural stones on a neutral surface.',
    caption: 'Considered Materials',
  },
  {
    title: 'Minimal Skincare Packaging',
    image:
      'https://images.pexels.com/photos/8101513/pexels-photo-8101513.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Minimalist flat lay of cosmetic bottles and jars on linen cloth.',
    caption: 'Quiet Design',
  },
];

export default function IngredientEditorial() {
  return (
    <section id="ingredients" className="bg-forest py-20 text-cream sm:py-28">
      <div className="container-editorial">
        <div className="reveal max-w-2xl">
          <p className="eyebrow text-sage-light">An Editorial Study</p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Rooted in Simplicity.</h2>
          <p className="mt-5 text-[15px] leading-relaxed text-cream/75">
            A visual study in thoughtful rituals, botanical inspiration, and considered design.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <figure key={f.title} className={`reveal reveal-delay-${i + 1} group`}>
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={f.image}
                  alt={f.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-4 border-t border-cream/15 pt-4">
                <p className="text-[10px] font-medium uppercase tracking-widest2 text-sage-light">
                  {f.caption}
                </p>
                <h3 className="mt-2 font-serif text-xl text-cream">{f.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
