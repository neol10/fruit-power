import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function FactorySection() {
  return (
    <section
      id="fabrica"
      className="relative overflow-hidden bg-[#391578] py-20 text-white md:py-32"
    >
      {/* Sutileza tonal no canto superior sem exagero neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[#190B29]/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Fotografia real em grande destaque */}
          <figure
            className="fp-media-zoom relative overflow-hidden rounded-2xl bg-[#190B29] lg:col-span-6"
            data-reveal
          >
            <img
              src={BRAND_CONFIG.media.factoryPresenter}
              alt="Equipe Fruit Power apresentando pote de açaí de produção própria da fábrica"
              loading="lazy"
              width={1200}
              height={1962}
              className="aspect-[4/4.8] w-full object-cover object-top"
            />
          </figure>

          {/* Texto editorial */}
          <div className="lg:col-span-6" data-reveal>
            <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#96E43D] uppercase">
              Produção Própria
            </p>
            <h2 className="text-[clamp(2.3rem,5vw,4.2rem)] leading-[0.98] font-extrabold text-white">
              O sabor começa aqui.
            </h2>
            <p className="font-display mt-5 text-xl font-bold text-[#96E43D] md:text-2xl">
              Da nossa fábrica para a sua mesa.
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F8F5ED]/88 md:text-lg">
              A Fruit Power é pioneira no açaí em Limeira e conta com produção
              própria, atendendo tanto o consumidor final quanto o mercado de
              atacado.
            </p>

            {/* Pilares confirmados sem inventar dados */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-2">
              <div>
                <dt className="font-display text-lg font-bold text-white">
                  Pioneiros em Limeira
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#F8F5ED]/78">
                  Tradição e confiança construídas com identidade própria na
                  cidade.
                </dd>
              </div>
              <div>
                <dt className="font-display text-lg font-bold text-white">
                  Fábrica própria
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#F8F5ED]/78">
                  Fornecimento direto para quem consome na loja, no delivery ou
                  revende no atacado.
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <a
                href={BRAND_CONFIG.links.whatsappWholesale}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-primary px-7 py-3.5 text-sm md:text-base"
              >
                Fale com a fábrica
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#atacado"
                className="fp-btn fp-btn-outline-light px-7 py-3.5 text-sm md:text-base"
              >
                Atacado e Varejo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
