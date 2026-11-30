import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

interface HeaderProps {
  isSolid: boolean;
}

export function Header({ isSolid }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Travar scroll quando menu mobile aberto + fechar com Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ease-out ${
        isSolid || menuOpen
          ? 'border-b border-white/10 bg-[#190B29]/95'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 md:h-[74px] md:px-10">
        {/* Logo Fruit Power oficial */}
        <a
          href="#inicio"
          className="group flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96E43D] sm:gap-3"
          aria-label="Fruit Power Açaí — Ir para o início"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#391578] ring-1 ring-white/20 md:h-11 md:w-11">
            <img
              src={BRAND_CONFIG.media.logo}
              alt="Logo Fruit Power Açaí"
              width={44}
              height={44}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="font-display truncate whitespace-nowrap text-base font-bold tracking-tight text-white sm:text-lg">
            Fruit Power
            <span className="ml-1.5 text-[11px] font-semibold tracking-wider text-[#96E43D] uppercase sm:text-xs">
              Açaí
            </span>
          </span>
        </a>

        {/* Navegação Desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {BRAND_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#F8F5ED]/88 transition-colors duration-150 hover:text-[#96E43D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96E43D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop + Botão Mobile */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={BRAND_CONFIG.links.whatsappOrder}
            target="_blank"
            rel="noopener noreferrer"
            className="fp-btn fp-btn-primary hidden px-5 py-2.5 text-sm md:inline-flex"
          >
            Peça agora
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#190B29]/60 text-white transition-transform duration-150 active:scale-95 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <div
        id="mobile-nav"
        aria-hidden={!menuOpen}
        className={`overflow-hidden border-t border-white/10 bg-[#190B29] transition-[max-height,opacity] duration-300 lg:hidden ${
          menuOpen ? 'max-h-[420px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-drawer)' }}
      >
        <nav aria-label="Navegação mobile" className="flex flex-col px-6 py-5">
          {BRAND_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/8 py-3.5 text-base font-medium text-[#F8F5ED] transition-colors duration-150 hover:text-[#96E43D]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={BRAND_CONFIG.links.whatsappOrder}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="fp-btn fp-btn-primary mt-5 w-full py-3.5 text-sm"
          >
            Peça agora pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
