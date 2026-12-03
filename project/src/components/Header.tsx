import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useScrolled } from '@/hooks/useReveal';

const navLinks = [
  { label: 'Shop', href: '#collection' },
  { label: 'Our Philosophy', href: '#philosophy' },
];

export default function Header({ cartCount }: { cartCount: number }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-forest text-cream/90 text-center">
        <p className="container-editorial py-2.5 text-[10px] font-medium uppercase tracking-widest2 sm:text-[11px]">
          A More Thoughtful Approach to Everyday Skincare
        </p>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(64,58,50,0.08)]'
            : 'bg-cream/40 backdrop-blur-sm'
        }`}
      >
        <nav className="container-editorial flex items-center justify-between py-4 lg:py-5">
          {/* Left — desktop links */}
          <div className="hidden flex-1 items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="flex flex-1 items-center text-forest transition-colors hover:text-sage-dark lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
            <span className="ml-2 text-xs font-medium uppercase tracking-widest">Menu</span>
          </button>

          {/* Center — wordmark */}
          <a href="#top" className="flex flex-1 justify-center" aria-label="VELORA home">
            <span className="wordmark text-2xl text-forest lg:text-[28px]">VELORA</span>
          </a>

          {/* Right — icons */}
          <div className="flex flex-1 items-center justify-end gap-5">
            <button
              type="button"
              aria-label="Search"
              onClick={() => alert('Search is a demo control — no search functionality is implemented in this concept site.')}
              className="text-forest transition-colors hover:text-sage-dark"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
              onClick={() => alert('Your bag is a demo. This concept site does not process orders or payments.')}
              className="relative text-forest transition-colors hover:text-sage-dark"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-sage px-1 text-[9px] font-medium text-forest">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-cream transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <span className="wordmark text-2xl text-forest">VELORA</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="text-forest transition-colors hover:text-sage-dark"
          >
            <X className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
        <nav className="mt-10 flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-serif text-3xl text-forest transition-colors hover:text-sage-dark"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#collection"
            onClick={() => setOpen(false)}
            className="font-serif text-3xl text-forest transition-colors hover:text-sage-dark"
          >
            Collection
          </a>
          <a
            href="#newsletter"
            onClick={() => setOpen(false)}
            className="font-serif text-3xl text-forest transition-colors hover:text-sage-dark"
          >
            Newsletter
          </a>
        </nav>
      </div>
    </>
  );
}
