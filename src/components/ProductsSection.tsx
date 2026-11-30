import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function ProductsSection() {
  return (
    <section
      id="produtos"
      className="relative bg-[#F8F5ED] py-20 text-[#18131E] md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Cabeçalho editorial assimétrico */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#391578] uppercase">
              Nossos Produtos
            </p>
            <h2 className="text-[clamp(2.2rem,5vw,4.25rem)] leading-[0.98] font-extrabold text-[#190B29]">
              Uma dose de sabor.
              <br />
              Uma explosão de{' '}
              <span className="text-[#391578]">energia.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5 lg:items-end lg:text-right" data-reveal>
            <p className="max-w-md text-base leading-relaxed text-[#524860] md:text-lg">
              Açaí cremoso de produção própria, servido na textura certa para
              transformar qualquer pausa do dia em uma experiência marcante.
            </p>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <a
                href={BRAND_CONFIG.links.ifood}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-purple px-6 py-3.5 text-sm md:text-base"
              >
                Explore nosso cardápio
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_CONFIG.links.whatsappOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-outline-dark px-6 py-3.5 text-sm md:text-base"
              >
                Peça pelo WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Composição fotográfica editorial assimétrica (materiais reais) */}
        <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Foto principal — close gastronômico real */}
          <figure
            className="fp-media-zoom relative overflow-hidden rounded-2xl bg-[#190B29] lg:col-span-7"
            data-reveal
          >
            <img
              src={BRAND_CONFIG.media.poteClose}
              alt="Close-up gastronômico de açaí cremoso Fruit Power com morangos frescos e calda"
              loading="lazy"
              width={1400}
              height={1867}
              className="aspect-[4/4.6] h-full w-full object-cover md:aspect-[4/4.2]"
            />
            <figcaption className="sr-only">
              Pote oficial Fruit Power com açaí cremoso, morangos frescos e calda.
            </figcaption>
          </figure>

          {/* Coluna direita escalonada com duas composições reais */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:gap-8">
            <figure
              className="fp-media-zoom overflow-hidden rounded-2xl bg-[#EFE9DC]"
              data-reveal
            >
              <img
                src={BRAND_CONFIG.media.lifestyle}
                alt="Cliente saboreando o pote oficial Fruit Power Açaí"
                loading="lazy"
                width={1400}
                height={1750}
                className="aspect-[4/4.4] w-full object-cover object-top"
              />
            </figure>

            <div className="grid grid-cols-12 items-center gap-4 border-t border-[#190B29]/12 pt-6 sm:gap-5" data-reveal>
              <figure className="fp-media-zoom col-span-4 overflow-hidden rounded-xl bg-[#391578] sm:col-span-5">
                <img
                  src={BRAND_CONFIG.media.poteHand}
                  alt="Embalagem oficial Fruit Power Açaí servida na loja"
                  loading="lazy"
                  width={1200}
                  height={2133}
                  className="aspect-[4/4.5] w-full object-cover object-bottom"
                />
              </figure>
              <div className="col-span-8 sm:col-span-7">
                <p className="font-display text-lg leading-snug font-bold text-[#190B29] md:text-xl">
                  Identidade própria do primeiro ao último sabor.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#524860]">
                  Do balcão self-service na loja até o delivery na sua casa, com
                  o padrão oficial da nossa fábrica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
