export const BRAND_CONFIG = {
  name: 'Fruit Power Açaí',
  shortName: 'Fruit Power',
  location: 'Limeira — SP',
  hours: {
    days: 'Segunda a domingo',
    time: 'Das 11h às 20h',
    full: 'Segunda a domingo, das 11h às 20h',
  },
  links: {
    whatsappBase: 'https://wa.me/5519974145442',
    whatsappOrder:
      'https://wa.me/5519974145442?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20meu%20a%C3%A7a%C3%AD%20Fruit%20Power.',
    whatsappWholesale:
      'https://wa.me/5519974145442?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20as%20op%C3%A7%C3%B5es%20de%20fornecimento%20de%20a%C3%A7a%C3%AD%20no%20atacado.',
    ifood:
      'https://www.ifood.com.br/delivery/limeira-sp/fruit-power-acai--fabrica-jardim-residencial-granja-machado/d8de461c-760b-47b8-8987-e3e5eba2c81f',
    instagram: 'https://www.instagram.com/fruitpower_fabrica/',
    facebook: 'https://www.facebook.com/profile.php?id=61568166683074',
    newneo: 'https://newneo.com.br/',
  },
  navigation: [
    { label: 'Início', href: '#inicio' },
    { label: 'Nossos Produtos', href: '#produtos' },
    { label: 'A Fábrica', href: '#fabrica' },
    { label: 'Atacado', href: '#atacado' },
    { label: 'Nosso Espaço', href: '#espaco' },
  ],
  highlights: [
    'Produção Própria',
    'Atacado & Varejo',
    'Self-Service',
    'Área Kids',
  ],
  media: {
    logo: '/images/logo.webp',
    heroDesktopVideo: '/videos/hero-desktop.mp4',
    heroMobileVideo: '/videos/hero-mobile.mp4',
    heroDesktopPoster: '/videos/hero-desktop-poster.webp',
    heroMobilePoster: '/videos/hero-mobile-poster.webp',
    poteClose: '/images/pote-2.webp',
    poteHand: '/images/pote.webp',
    lifestyle: '/images/comercial.webp',
    factoryPresenter: '/images/apresentador.webp',
    storefront: '/images/estabelecimento.webp',
  },
} as const;
