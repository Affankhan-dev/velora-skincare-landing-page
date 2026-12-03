import { useState, type FormEvent } from 'react';
import { Check, AlertCircle } from 'lucide-react';

type Status = 'idle' | 'success' | 'error';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const validate = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Thank you — this is a front-end demo, so your email was not stored or sent.');
    setEmail('');
  };

  return (
    <section id="newsletter" className="bg-cream py-20 sm:py-28">
      <div className="container-editorial">
        <div className="reveal mx-auto max-w-xl text-center">
          <p className="eyebrow">Stay in Touch</p>
          <h2 className="mt-4 font-serif text-4xl text-forest sm:text-5xl">
            A Little More Ritual.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-espresso/70">
            Receive occasional notes on skincare inspiration, thoughtful routines, and the
            world of VELORA.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="reveal reveal-delay-1 mx-auto mt-10 max-w-md"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="Your email address"
              aria-invalid={status === 'error'}
              className="flex-1 border border-espresso/20 bg-ivory px-5 py-4 text-sm text-espresso placeholder-espresso/40 outline-none transition-colors focus:border-sage focus:bg-white"
            />
            <button type="submit" className="btn-primary shrink-0">
              Subscribe
            </button>
          </div>

          <div className="mt-3 flex min-h-5 items-center justify-center gap-2 text-center text-xs sm:justify-start">
            {status === 'success' && (
              <p className="flex items-center gap-2 text-sage-dark">
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                {message}
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-2 text-red-700">
                <AlertCircle className="h-3.5 w-3.5" strokeWidth={2} />
                {message}
              </p>
            )}
          </div>

          <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-espresso/40 sm:text-left">
            Demo only — no data is sent or stored. Real subscriptions require a connected service.
          </p>
        </form>
      </div>
    </section>
  );
}
