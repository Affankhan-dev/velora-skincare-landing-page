import { ArrowUpRight, Check } from 'lucide-react';
import { products, type Product } from '@/data/products';

function ProductCard({ product, onAdd }: { product: Product; onAdd: (p: Product) => void }) {
  return (
    <article className="reveal group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/[0.04]" />
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl text-forest">{product.name}</h3>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-widest text-sage-dark">
            {product.category}
          </p>
        </div>
        <span className="font-serif text-lg text-espresso">{product.price}</span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-espresso/70">{product.description}</p>

      <button
        type="button"
        onClick={() => onAdd(product)}
        className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-forest transition-colors hover:text-sage-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <span className="relative pb-1">
          Add to Bag
          <span className="absolute -bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
        </span>
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </article>
  );
}

export default function FeaturedProducts({ onAdd }: { onAdd: (p: Product) => void }) {
  return (
    <section id="collection" className="bg-cream py-20 sm:py-28">
      <div className="container-editorial">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow">The Essentials</p>
          <h2 className="mt-4 font-serif text-4xl text-forest sm:text-5xl">Your Ritual, Refined.</h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-espresso/70">
            Meet the considered essentials at the heart of the VELORA skincare concept.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <div key={product.id} className={`reveal reveal-delay-${i + 1}`}>
              <ProductCard product={product} onAdd={onAdd} />
            </div>
          ))}
        </div>

        <div className="reveal mt-14 text-center">
          <a href="#newsletter" className="link-underline">
            View All Essentials
          </a>
        </div>

        <p className="reveal mt-6 text-center text-[10px] uppercase tracking-widest text-espresso/40">
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3 w-3" strokeWidth={2} />
            Illustrative prices for a fictional concept
          </span>
        </p>
      </div>
    </section>
  );
}
