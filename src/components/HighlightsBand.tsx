import { BRAND_CONFIG } from '../config/brand';

export function HighlightsBand() {
  return (
    <section
      aria-label="Diferenciais Fruit Power Açaí"
      className="relative z-10 border-y border-white/10 bg-[#190B29] text-[#F8F5ED]"
    >
      <div className="mx-auto max-w-7xl px-6 py-7 md:px-10 md:py-9">
        <ul className="grid grid-cols-2 gap-y-5 md:flex md:items-center md:justify-between md:gap-6">
          {BRAND_CONFIG.highlights.map((item, idx) => (
            <li
              key={item}
              className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#F8F5ED]/90 uppercase md:text-sm"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#76C900]"
              />
              <span>{item}</span>
              {idx < BRAND_CONFIG.highlights.length - 1 && (
                <span
                  aria-hidden="true"
                  className="ml-6 hidden h-4 w-px bg-white/15 lg:inline-block"
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
