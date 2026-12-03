import { useCallback, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import type { Product } from '@/data/products';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PhilosophyStrip from '@/components/PhilosophyStrip';
import FeaturedProducts from '@/components/FeaturedProducts';
import BrandStory from '@/components/BrandStory';
import IngredientEditorial from '@/components/IngredientEditorial';
import Benefits from '@/components/Benefits';
import PromoBanner from '@/components/PromoBanner';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function App() {
  const ref = useReveal<HTMLDivElement>();
  const [cart, setCart] = useState<string[]>([]);

  const handleAdd = useCallback((product: Product) => {
    setCart((prev) => [...prev, product.id]);
    alert(`Added "${product.name}" to your demo bag. This concept site does not process orders.`);
  }, []);

  return (
    <div ref={ref} className="min-h-screen bg-cream">
      <Header cartCount={cart.length} />
      <main>
        <Hero />
        <PhilosophyStrip />
        <FeaturedProducts onAdd={handleAdd} />
        <BrandStory />
        <IngredientEditorial />
        <Benefits />
        <PromoBanner />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
