import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function DeliveryCtaSection() {
  return (
    <section
      aria-labelledby="delivery-cta-title"
      className="relative overflow-hidden bg-[#190B29] py-20 text-white md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Copy & CTAs */}
          <div className="lg:col-span-6" data-reveal>
            <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#96E43D] uppercase">
              Delivery & Loja
            </p>
            <h2
              id="delivery-cta-title"
              className="text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[0.96] font-extrabold text-white"
            >
              Bateu aquela{' '}
              <span className="text-[#96E43D]">vontade?</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#F8F5ED]/85 md:text-xl">
              Seu próximo momento Fruit Power está a poucos cliques.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_CONFIG.links.whatsappOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-primary px-7 py-4 text-sm md:text-base"
              >
                Peça pelo WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_CONFIG.links.ifood}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-outline-light px-7 py-4 text-sm md:text-base"
              >
                Peça pelo iFood
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-6 text-sm text-[#F8F5ED]/62">
              {BRAND_CONFIG.location} · {BRAND_CONFIG.hours.full}
            </p>
          </div>

          {/* Imagem gastronômica em destaque */}
          <figure
            className="fp-media-zoom relative overflow-hidden rounded-2xl bg-[#12061E] lg:col-span-6"
            data-reveal
          >
            <img
              src={BRAND_CONFIG.media.poteClose}
              alt="Açaí cremoso Fruit Power com morangos frescos e calda"
              loading="lazy"
              width={1400}
              height={1867}
              className="aspect-[4/4.2] w-full object-cover object-center"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
