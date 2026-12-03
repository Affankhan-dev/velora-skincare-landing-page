import { Instagram, Twitter, Facebook } from 'lucide-react';

const shopLinks = [
  { label: 'The Daily Cleanser', href: '#collection' },
  { label: 'The Radiance Serum', href: '#collection' },
  { label: 'The Comfort Cream', href: '#collection' },
  { label: 'View All Essentials', href: '#collection' },
];

const brandLinks = [
  { label: 'Our Philosophy', href: '#philosophy' },
  { label: 'Ingredients & Design', href: '#ingredients' },
  { label: 'Newsletter', href: '#newsletter' },
  { label: 'Contact (Placeholder)', href: '#top' },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="container-editorial py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <span className="wordmark text-3xl text-cream">VELORA</span>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              Thoughtfully designed skincare essentials that turn everyday routines into
              moments of self-care.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-widest2 text-sage-light">
              Shop
            </h3>
            <ul className="mt-5 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/75 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-widest2 text-sage-light">
              Brand
            </h3>
            <ul className="mt-5 space-y-3">
              {brandLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/75 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + contact */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-widest2 text-sage-light">
              Connect
            </h3>
            <p className="mt-5 text-sm text-cream/70">
              hello@velora-concept.example
              <br />
              <span className="text-cream/45">Placeholder contact · fictional brand</span>
            </p>
            <div className="mt-6 flex gap-4">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Facebook, label: 'Facebook' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={`${label} (placeholder link for fictional brand)`}
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`${label} is a placeholder — VELORA is a fictional demo brand.`);
                  }}
                  className="flex h-9 w-9 items-center justify-center border border-cream/20 rounded-full text-cream/80 transition-all duration-300 hover:border-sage-light hover:text-cream"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-8 sm:flex-row">
          <p className="text-[11px] text-cream/55">
            © {new Date().getFullYear()} VELORA — A fictional portfolio concept. All rights reserved.
          </p>
          <p className="text-[10px] uppercase tracking-widest text-cream/40">
            Elevate Your Everyday Ritual
          </p>
        </div>
      </div>
    </footer>
  );
}
