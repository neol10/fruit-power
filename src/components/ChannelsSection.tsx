import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function ChannelsSection() {
  return (
    <section
      id="atacado"
      className="relative bg-[#F8F5ED] py-20 text-[#18131E] md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl" data-reveal>
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#391578] uppercase">
            Atacado e Varejo
          </p>
          <h2 className="text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.0] font-extrabold text-[#190B29]">
            Fruit Power para você.
            <br />
            Fruit Power para{' '}
            <span className="text-[#391578]">seu negócio.</span>
          </h2>
        </div>

        {/* Dois grandes blocos editoriais complementares (sem cara de tabela de planos) */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* CAMINHO 01 — VAREJO */}
          <article
            className="flex flex-col justify-between rounded-2xl border border-[#190B29]/12 bg-[#EFE9DC] p-8 md:p-12"
            data-reveal
          >
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.2em] text-[#391578] uppercase">
                Varejo
              </span>
              <h3 className="mt-5 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.05] font-extrabold text-[#190B29]">
                Seu momento Fruit Power.
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#524860] md:text-lg">
                Desfrute do sabor do açaí no nosso espaço ou peça pelo delivery.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-3.5 border-t border-[#190B29]/12 pt-8">
              <a
                href={BRAND_CONFIG.links.whatsappOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-purple px-7 py-3.5 text-sm md:text-base"
              >
                Quero meu açaí
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_CONFIG.links.ifood}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-outline-dark px-6 py-3.5 text-sm md:text-base"
              >
                Pedir no iFood
              </a>
            </div>
          </article>

          {/* CAMINHO 02 — ATACADO */}
          <article
            className="flex flex-col justify-between rounded-2xl bg-[#190B29] p-8 text-white md:p-12"
            data-reveal
          >
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.2em] text-[#96E43D] uppercase">
                Atacado
              </span>
              <h3 className="mt-5 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.05] font-extrabold text-white">
                Leve Fruit Power para o seu negócio.
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#F8F5ED]/82 md:text-lg">
                Conheça nossas opções de fornecimento de açaí com produção
                própria.
              </p>
            </div>

            <div className="mt-12 border-t border-white/12 pt-8">
              <a
                href={BRAND_CONFIG.links.whatsappWholesale}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-btn fp-btn-primary px-7 py-3.5 text-sm md:text-base"
              >
                Quero comprar no atacado
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
