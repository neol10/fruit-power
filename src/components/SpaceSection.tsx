import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function SpaceSection() {
  return (
    <section
      id="espaco"
      className="relative border-t border-[#190B29]/10 bg-[#F8F5ED] py-20 text-[#18131E] md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* BLOCO 1 — EXPERIÊNCIA PRESENCIAL */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6" data-reveal>
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#391578] uppercase">
              Experiência Presencial
            </p>
            <h2 className="text-[clamp(2.2rem,4.8vw,4rem)] leading-[0.98] font-extrabold text-[#190B29]">
              Mais que açaí.
              <br />
              Momentos para{' '}
              <span className="text-[#391578]">compartilhar.</span>
            </h2>
          </div>

          <div
            className="grid gap-6 border-t border-[#190B29]/12 pt-6 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
            data-reveal
          >
            <div>
              <h3 className="font-display text-xl font-bold text-[#391578]">
                Self-Service
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#524860]">
                Monte seu açaí do seu jeito.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#391578]">
                Área Kids
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#524860]">
                Um espaço para os pequenos aproveitarem também.
              </p>
            </div>
          </div>
        </div>

        {/* BLOCO 2 — NOSSO ESPAÇO (fachada real do estabelecimento) */}
        <div className="mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <figure
            className="fp-media-zoom relative overflow-hidden rounded-2xl bg-[#190B29] lg:col-span-7"
            data-reveal
          >
            <img
              src={BRAND_CONFIG.media.storefront}
              alt="Fachada da Fruit Power Açaí Loja de Fábrica em Limeira com acesso ao salão e Área Kids"
              loading="lazy"
              width={1600}
              height={2000}
              className="aspect-[16/12] w-full object-cover object-[50%_26%]"
            />
          </figure>

          <div className="lg:col-span-5" data-reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#391578] uppercase">
              Nosso Espaço
            </p>
            <h3 className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] font-extrabold text-[#190B29]">
              Viva a experiência Fruit Power.
            </h3>

            <div className="mt-8 space-y-5 border-y border-[#190B29]/12 py-6">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#391578]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-base font-bold text-[#190B29]">
                    {BRAND_CONFIG.location}
                  </p>
                  <p className="text-sm text-[#524860]">Loja de fábrica</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#391578]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-base font-bold text-[#190B29]">
                    {BRAND_CONFIG.hours.days}
                  </p>
                  <p className="text-sm text-[#524860]">
                    {BRAND_CONFIG.hours.time}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={BRAND_CONFIG.links.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-purple px-7 py-3.5 text-sm md:text-base"
              >
                Fale com nossa equipe
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
