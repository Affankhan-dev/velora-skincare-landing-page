const phrases = [
  'Less, But Better',
  'Ritual Over Routine',
  'Beauty in Simplicity',
];

export default function PhilosophyStrip() {
  return (
    <section className="border-y border-espresso/10 bg-cream">
      <div className="container-editorial py-7 sm:py-8">
        <ul className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-0">
          {phrases.map((phrase, i) => (
            <li
              key={phrase}
              className={`reveal flex items-center text-[11px] font-medium uppercase tracking-widest2 text-espresso/70 ${
                i > 0 ? 'sm:before:mx-10 sm:before:h-3 sm:before:w-px sm:before:bg-espresso/20 sm:before:content-[""]' : ''
              }`}
            >
              {phrase}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
