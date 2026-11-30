import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

gsap.registerPlugin(ScrollTrigger);

interface CinematicHeroProps {
  onPastHeroChange?: (isPast: boolean) => void;
}

export function CinematicHero({ onPastHeroChange }: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const moment1Ref = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const moment2Ref = useRef<HTMLDivElement | null>(null);
  const moment3Ref = useRef<HTMLDivElement | null>(null);
  const moment4TitleRef = useRef<HTMLDivElement | null>(null);
  const moment4CtaRef = useRef<HTMLDivElement | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [videoReady, setVideoReady] = useState(false);

  // Refs de controle interno do seek (nunca usar setState por frame)
  const durationRef = useRef<number>(10);
  const isSeekingRef = useRef<boolean>(false);
  const pendingTimeRef = useRef<number | null>(null);
  const lastAppliedTimeRef = useRef<number>(-1);
  const initializedSrcRef = useRef<string | null>(null);

  // Observar breakpoint desktop/mobile sem baixar ambos os arquivos
  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    mqMobile.addEventListener('change', handleMobileChange);
    mqMotion.addEventListener('change', handleMotionChange);

    return () => {
      mqMobile.removeEventListener('change', handleMobileChange);
      mqMotion.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const videoSrc = isMobile
    ? BRAND_CONFIG.media.heroMobileVideo
    : BRAND_CONFIG.media.heroDesktopVideo;

  const posterSrc = isMobile
    ? BRAND_CONFIG.media.heroMobilePoster
    : BRAND_CONFIG.media.heroDesktopPoster;

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section) return;

    // Fallback funcional para prefers-reduced-motion
    if (reducedMotion) {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'bottom top+=80',
        onEnter: () => onPastHeroChange?.(true),
        onLeaveBack: () => onPastHeroChange?.(false),
      });
      return () => trigger.kill();
    }

    if (!video) return;

    // Guard contra inicializações repetidas para a mesma mídia
    if (initializedSrcRef.current === videoSrc) return;
    initializedSrcRef.current = videoSrc;

    isSeekingRef.current = false;
    pendingTimeRef.current = null;
    lastAppliedTimeRef.current = -1;
    setVideoReady(false);

    const applySeek = (rawTime: number) => {
      const dur = durationRef.current;
      if (!dur || !Number.isFinite(dur) || video.readyState < 1) return;

      const maxTime = Math.max(0, dur - 0.04);
      const targetTime = Math.min(Math.max(rawTime, 0), maxTime);

      if (Math.abs(targetTime - lastAppliedTimeRef.current) < 0.008) {
        return;
      }

      if (isSeekingRef.current || video.seeking) {
        pendingTimeRef.current = targetTime;
        return;
      }

      isSeekingRef.current = true;
      lastAppliedTimeRef.current = targetTime;
      try {
        video.currentTime = targetTime;
      } catch {
        isSeekingRef.current = false;
      }
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (pendingTimeRef.current !== null) {
        const next = pendingTimeRef.current;
        pendingTimeRef.current = null;
        if (Math.abs(next - lastAppliedTimeRef.current) >= 0.008) {
          applySeek(next);
        }
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }
      video.pause();
      setVideoReady(true);
      // Sincroniza com a posição atual do scroll se o usuário já rolou antes do metadata
      applySeek(scrubState.progress * durationRef.current);
    };

    const handleLoadedData = () => {
      video.pause();
      setVideoReady(true);
    };

    const scrubState = { progress: 0 };

    video.pause();
    video.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true });
    video.addEventListener('loadeddata', handleLoadedData, { once: true });
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    const ctx = gsap.context(() => {
      // Estados iniciais garantidos (nunca usar scale(0) — Emil Kowalski)
      gsap.set(moment1Ref.current, { opacity: 1, y: 0 });
      gsap.set(indicatorRef.current, { opacity: 1, y: 0 });
      gsap.set(moment2Ref.current, { opacity: 0, y: -16 });
      gsap.set(moment3Ref.current, { opacity: 0, y: 18 });
      gsap.set(moment4TitleRef.current, { opacity: 0, y: 18 });
      gsap.set(moment4CtaRef.current, { opacity: 0, y: 14, pointerEvents: 'none' });

      // Única timeline mestra coordenando vídeo + frases + barra de progresso
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 0.25,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onLeave: () => onPastHeroChange?.(true),
          onEnterBack: () => onPastHeroChange?.(false),
        },
      });

      // 1) Progresso contínuo do vídeo atrelado à timeline suavizada pelo scrub
      masterTl.to(
        scrubState,
        {
          progress: 1,
          duration: 1,
          ease: 'none',
          onUpdate: () => {
            applySeek(scrubState.progress * durationRef.current);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${scrubState.progress})`;
            }
          },
        },
        0,
      );

      // 2) MOMENTO 01 — A ORIGEM (0.00 → 0.20): colher carregada de açaí
      masterTl.to(
        indicatorRef.current,
        { opacity: 0, y: 10, duration: 0.08, ease: 'power2.out' },
        0.04,
      );
      masterTl.to(
        moment1Ref.current,
        { opacity: 0, y: -18, duration: 0.06, ease: 'power2.inOut' },
        0.14,
      );

      // 3) MOMENTO 02 — A DESCIDA (0.20 → 0.47): açaí escorrendo verticalmente
      masterTl.to(
        moment2Ref.current,
        { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
        0.20,
      );
      // Acompanhamento vertical sutil acompanhando a descida do açaí
      masterTl.to(
        moment2Ref.current,
        { y: 14, duration: 0.14, ease: 'none' },
        0.27,
      );
      masterTl.to(
        moment2Ref.current,
        { opacity: 0, y: 24, duration: 0.06, ease: 'power2.inOut' },
        0.41,
      );

      // 4) MOMENTO 03 — O ENCONTRO (0.47 → 0.73): revelação do pote Fruit Power
      masterTl.to(
        moment3Ref.current,
        { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
        0.47,
      );
      masterTl.to(
        moment3Ref.current,
        { opacity: 0, y: -6, duration: 0.06, ease: 'power2.inOut' },
        0.67,
      );

      // 5) MOMENTO 04 — GRANDE FINAL (0.72 → 1.00): composição final do pote
      masterTl.to(
        moment4TitleRef.current,
        { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.72,
      );
      masterTl.to(
        moment4CtaRef.current,
        {
          opacity: 1,
          y: 0,
          pointerEvents: 'auto',
          duration: 0.08,
          ease: 'power2.out',
        },
        0.76,
      );
    }, sectionRef);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('seeked', handleSeeked);
      initializedSrcRef.current = null;
      ctx.revert();
    };
  }, [videoSrc, reducedMotion, onPastHeroChange]);

  // Fallback elegante para prefers-reduced-motion
  if (reducedMotion) {
    return (
      <section
        id="inicio"
        ref={sectionRef}
        className="relative h-[100svh] w-full overflow-hidden bg-[#190B29]"
      >
        <img
          src={posterSrc}
          alt="Açaí cremoso Fruit Power"
          className="h-full w-full object-cover"
          width={isMobile ? 720 : 1280}
          height={isMobile ? 1280 : 720}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(25,11,41,0.82) 0%, rgba(25,11,41,0.45) 55%, rgba(25,11,41,0.2) 100%)',
          }}
        />
        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-6 md:px-12">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#96E43D] uppercase">
            Fruit Power Açaí
          </p>
          <h1 className="hero-text-shadow max-w-xl text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] font-extrabold text-white">
            Desperte
            <br />
            <span className="text-[#96E43D]">seu poder.</span>
          </h1>
          <p className="hero-text-shadow mt-4 max-w-md text-base text-[#F8F5ED]/90 md:text-lg">
            Pioneiros no açaí em Limeira.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={BRAND_CONFIG.links.whatsappOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="fp-btn fp-btn-primary px-7 py-3.5 text-sm md:text-base"
            >
              Peça seu açaí
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#fabrica"
              className="fp-btn fp-btn-outline-light px-7 py-3.5 text-sm md:text-base"
            >
              Conheça nossa fábrica
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Experiência cinematográfica Fruit Power Açaí"
      className="relative h-[100svh] w-full overflow-hidden bg-[#190B29]"
    >
      {/* Poster imediato como camada base — evita tela preta enquanto o vídeo carrega */}
      <img
        src={posterSrc}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          videoReady ? 'opacity-0' : 'opacity-100'
        }`}
        width={isMobile ? 720 : 1280}
        height={isMobile ? 1280 : 720}
        fetchPriority="high"
      />

      {/* Vídeo único carregado conforme viewport (desktop OU mobile) */}
      <video
        ref={videoRef}
        key={videoSrc}
        src={videoSrc}
        poster={posterSrc}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[42%_center] md:object-center"
      />

      {/* Gradientes localizados para legibilidade sem escurecer a fotografia gastronômica */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(18,6,30,0.72) 0%, rgba(18,6,30,0.34) 36%, rgba(18,6,30,0) 64%), linear-gradient(180deg, rgba(18,6,30,0.42) 0%, rgba(18,6,30,0) 22%, rgba(18,6,30,0) 80%, rgba(25,11,41,0.88) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(18,6,30,0.78) 0%, rgba(18,6,30,0.28) 32%, rgba(18,6,30,0) 52%, rgba(18,6,30,0.25) 75%, rgba(25,11,41,0.9) 100%)',
        }}
      />

      {/* Camada de frases sincronizadas */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* MOMENTO 01 — A ORIGEM */}
        <div
          ref={moment1Ref}
          className="absolute right-5 bottom-[16svh] left-5 max-w-xl sm:right-6 sm:left-6 md:top-1/2 md:right-auto md:bottom-auto md:left-[6vw] md:max-w-[38vw] md:-translate-y-1/2"
        >
          <p className="hero-text-shadow mb-2.5 text-[11px] font-semibold tracking-[0.22em] text-[#96E43D] uppercase sm:mb-3 sm:text-xs md:text-sm">
            Fruit Power Açaí
          </p>
          <h1 className="hero-text-shadow text-[clamp(2.15rem,9vw,3rem)] leading-[0.98] font-extrabold text-white md:text-[clamp(2.8rem,6.2vw,5.15rem)]">
            Tudo começa
            <br />
            com o <span className="text-[#96E43D]">sabor.</span>
          </h1>
        </div>

        {/* Indicador de scroll discreto e visível */}
        <div
          ref={indicatorRef}
          className="absolute inset-x-0 bottom-[3.5svh] flex flex-col items-center gap-1.5 text-[#F8F5ED]/90 sm:bottom-[4.5svh] sm:gap-2"
        >
          <span className="hero-text-shadow text-[10px] font-semibold tracking-[0.24em] uppercase sm:text-[11px]">
            Role para explorar
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-[#190B29]/35">
            <ArrowDown className="h-3.5 w-3.5 text-[#96E43D]" aria-hidden="true" />
          </span>
        </div>

        {/* MOMENTO 02 — A DESCIDA */}
        <div
          ref={moment2Ref}
          className="absolute right-5 bottom-[15svh] left-5 max-w-lg sm:right-6 sm:left-6 md:top-[38%] md:right-auto md:bottom-auto md:left-[6vw] md:max-w-[35vw]"
        >
          <h2 className="hero-text-shadow text-[clamp(2.1rem,8.5vw,2.9rem)] leading-[0.98] font-extrabold text-white md:text-[clamp(2.6rem,5.6vw,4.75rem)]">
            Cremosidade
            <br />
            que <span className="text-[#96E43D]">conquista.</span>
          </h2>
        </div>

        {/* MOMENTO 03 — O ENCONTRO (sempre abaixo do header fixo de 68px no mobile) */}
        <div
          ref={moment3Ref}
          className="absolute top-[max(92px,13svh)] right-5 left-5 max-w-lg sm:right-6 sm:left-6 md:top-1/2 md:right-auto md:left-[6vw] md:max-w-[36vw] md:-translate-y-1/2"
        >
          <h2 className="hero-text-shadow text-[clamp(1.95rem,7.8vw,2.75rem)] leading-[0.98] font-extrabold text-white md:text-[clamp(2.6rem,5.4vw,4.6rem)]">
            Da nossa fábrica
            <br />
            para <span className="text-[#96E43D]">você.</span>
          </h2>
          <p className="hero-text-shadow mt-2.5 text-sm font-medium text-[#F8F5ED]/92 sm:mt-3 sm:text-base md:text-xl">
            Produção própria. Sabor de verdade.
          </p>
        </div>

        {/* MOMENTO 04 — GRANDE FINAL: Título (sempre abaixo do header fixo no mobile) */}
        <div
          ref={moment4TitleRef}
          className="absolute top-[max(92px,12.5svh)] right-5 left-5 max-w-lg sm:right-6 sm:left-6 md:top-[44%] md:right-auto md:left-[6vw] md:max-w-[36vw] md:-translate-y-1/2"
        >
          <h2 className="hero-text-shadow text-[clamp(2.1rem,8.4vw,2.95rem)] leading-[0.96] font-extrabold text-white md:text-[clamp(2.8rem,5.8vw,5rem)]">
            Desperte
            <br />
            <span className="text-[#96E43D]">seu poder.</span>
          </h2>
          <p className="hero-text-shadow mt-2 text-sm font-medium text-[#F8F5ED]/92 sm:mt-3 sm:text-base md:text-lg">
            Pioneiros no açaí em Limeira.
          </p>
        </div>

        {/* MOMENTO 04 — CTAs (mobile ancorado na base sem cobrir o pote; desktop logo abaixo do título) */}
        <div
          ref={moment4CtaRef}
          className="absolute right-5 bottom-[4svh] left-5 flex flex-wrap items-center gap-2.5 sm:right-6 sm:bottom-[5svh] sm:left-6 sm:gap-3 md:top-[calc(44%+7.5rem)] md:right-auto md:bottom-auto md:left-[6vw] md:max-w-[36vw]"
        >
          <a
            href={BRAND_CONFIG.links.whatsappOrder}
            target="_blank"
            rel="noopener noreferrer"
            className="fp-btn fp-btn-primary px-5 py-3 text-[13px] shadow-lg shadow-[#12061E]/40 sm:px-6 sm:py-3.5 sm:text-sm md:px-7 md:text-base"
          >
            Peça seu açaí
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#fabrica"
            className="fp-btn fp-btn-outline-light bg-[#190B29]/55 px-5 py-3 text-[13px] sm:px-6 sm:py-3.5 sm:text-sm md:px-7 md:text-base"
          >
            Conheça nossa fábrica
          </a>
        </div>
      </div>

      {/* Linha discreta de progresso na base do cinematográfico */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#76C900]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </section>
  );
}
