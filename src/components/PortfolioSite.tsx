"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { business, services, type Service } from "@/config/site";
import { buildWhatsAppUrl, formatPrice } from "@/lib/whatsapp";
import ResultsGallery from "./ResultsGallery";
import Testimonials from "./Testimonials";
import { ArrowIcon, InstagramIcon, LocationIcon, WhatsAppIcon } from "./icons";

const navigation = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Procedimentos" },
  { href: "#antes-depois", label: "Resultados" },
  { href: "#contato", label: "Contato" },
];

const servicePresentation: Record<string, { image: string; alt: string; detail: string; features: string[] }> = {
  "design-sobrancelhas": {
    image: "/images/antes-depois/sobrancelhas-depois.jpg",
    alt: "Resultado real de design de sobrancelhas realizado por Jeniffer Souza",
    detail: "O desenho que valoriza você.",
    features: ["Design", "Acabamento delicado", "Beleza natural"],
  },
  "design-sobrancelhas-henna": {
    image: "/images/antes-depois/henna-depois.jpg",
    alt: "Resultado real de design de sobrancelhas com henna",
    detail: "Definição em cada detalhe.",
    features: ["Design", "Aplicação de henna", "Olhar em destaque"],
  },
  "cilios-look-frances": {
    image: "/images/antes-depois/cilios-sobrancelhas-resultado-01.jpg",
    alt: "Detalhe dos cílios em resultado de atendimento da Arte no Olhar",
    detail: "Um novo realce para o seu olhar.",
    features: ["Look Francês", "Realce dos cílios", "Expressão valorizada"],
  },
  "combo-henna-cilios": {
    image: "/images/antes-depois/cacheada-depois.jpg",
    alt: "Resultado real de atendimento de cílios e sobrancelhas",
    detail: "Seu olhar, por completo.",
    features: ["Design com henna", "Cílios Look Francês", "Dois cuidados juntos"],
  },
};

export default function PortfolioSite() {
  const [selectedService, setSelectedService] = useState<Service>(services[0]);
  const [hasSelection, setHasSelection] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = shellRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!elements || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add("will-reveal");
        observer.observe(element);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={shellRef} className={`site-shell${hasSelection ? " has-mobile-booking" : ""}`}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <div className="brand-ribbon" aria-label="Cílios e sobrancelhas em Rio Branco, Acre">
          <span>Cílios & sobrancelhas</span><span className="ribbon-flower" aria-hidden="true"><RibbonMark /></span>
          <span>Beleza com identidade</span><span className="ribbon-flower" aria-hidden="true"><RibbonMark /></span>
          <span>Rio Branco, Acre</span>
        </div>
        <AboutSection />
        <ServicesSection selectedService={selectedService} onSelect={(service) => {
          setSelectedService(service);
          setHasSelection(true);
        }} />
        <ExperienceSection />
        <ResultsGallery />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
      <a className={`floating-whatsapp${hasSelection ? " with-booking" : ""}`} href={buildWhatsAppUrl(hasSelection ? selectedService : null)} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Jeni no WhatsApp">
        <WhatsAppIcon /><span className="floating-label">Vamos conversar?</span>
      </a>
      {hasSelection && <div className="mobile-booking-bar" role="region" aria-label="Agendar procedimento selecionado">
        <div aria-live="polite"><span>{selectedService.shortName}</span><strong>{formatPrice(selectedService.price)}</strong></div>
        <a className="button button-primary" href={buildWhatsAppUrl(selectedService)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Agendar</a>
      </div>}
    </div>
  );
}

function RibbonMark() {
  return <svg viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" stroke="currentColor" strokeWidth="1" /></svg>;
}

function Brand({ footer = false, onNavigate }: { footer?: boolean; onNavigate?: () => void }) {
  return <a className={`brand${footer ? " brand-footer" : ""}`} href="#inicio" onClick={onNavigate} aria-label="Jeni — Arte no Olhar, início"><span className="brand-name">Jeni<span className="brand-dot">.</span></span><span className="brand-tagline">Arte no Olhar</span></a>;
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = () => { setIsOpen(false); toggleRef.current?.focus(); };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === toggleRef.current) {
        event.preventDefault(); last?.focus();
      } else if (event.shiftKey && document.activeElement === links[0]) {
        event.preventDefault(); toggleRef.current?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); toggleRef.current?.focus();
      }
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (media.matches) close(); };
    media.addEventListener("change", onResize);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onResize);
    };
  }, [isOpen]);

  return <header className={`site-header${isScrolled ? " is-scrolled" : ""}${isOpen ? " menu-is-open" : ""}`}>
    <div className="header-inner">
      <Brand onNavigate={() => setIsOpen(false)} />
      <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</nav>
      <a className="header-booking button button-outline" href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Agendar horário<ArrowIcon /></a>
      <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setIsOpen(!isOpen)}><span /><span /></button>
    </div>
    <div ref={menuRef} id="mobile-menu" className="mobile-menu" inert={!isOpen}>
      <nav aria-label="Navegação no celular">{navigation.map((item, index) => <a href={item.href} key={item.href} onClick={() => setIsOpen(false)}><small>0{index + 1}</small>{item.label}<ArrowIcon /></a>)}</nav>
      <a className="button button-primary" href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>Agende seu momento<WhatsAppIcon /></a>
      <span className="mobile-menu-location">Rio Branco, Acre · Cílios & sobrancelhas</span>
    </div>
  </header>;
}

function Hero() {
  return <section id="inicio" className="hero-section">
    <div className="hero-content">
      <p className="eyebrow"><span className="eyebrow-line" />Beleza em cada detalhe</p>
      <h1>Seu olhar,<br /><em>sua essência.</em></h1>
      <p className="hero-copy">Realce sua beleza natural com cuidado, delicadeza e um olhar pensado especialmente para você.</p>
      <a className="button button-primary hero-booking" href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Agende seu momento<ArrowIcon /></a>
      <a className="text-link hero-secondary" href="#servicos">Conheça nossos procedimentos<ArrowIcon diagonal /></a>
      <div className="hero-location"><LocationIcon /><span>Rio Branco, Acre</span><span className="little-rule" /><span>Por Jeniffer Souza</span></div>
    </div>
    <div className="hero-visual">
      <div className="hero-photo"><Image src={business.ownerPhoto.src} alt={business.ownerPhoto.alt} fill sizes="(min-width: 1440px) 560px, (min-width: 768px) 46vw, 100vw" priority className="owner-image" /></div>
      <span className="hero-side-note">A sua beleza. A nossa inspiração.</span>
      <div className="hero-seal" aria-hidden="true"><svg viewBox="0 0 36 22" fill="none"><path d="M2 14C10 2 26 2 34 14M5 11l-3-4m10 0-1-5m13 5 1-5m6 9 3-4M2 14c8 9 24 9 32 0" stroke="currentColor" strokeWidth="1" /><circle cx="18" cy="13" r="5" stroke="currentColor" /></svg><span>Única.<br /><em>Como você.</em></span></div>
      <div className="hero-photo-caption"><span>Jeniffer Souza</span><small>Cílios & sobrancelhas</small></div>
    </div>
    <a className="hero-scroll" href="#sobre"><span>Descubra a experiência</span><ArrowIcon /></a>
  </section>;
}

function AboutSection() {
  return <section className="section about-section" id="sobre" data-reveal>
    <div className="about-visual">
      <div className="about-photo"><Image src={business.ownerPhoto.src} alt="Jeniffer Souza, a profissional por trás da Arte no Olhar" fill sizes="(min-width: 1200px) 400px, (min-width: 768px) 40vw, 85vw" /></div>
      <span className="about-image-note">Um olhar atento faz a diferença.</span>
      <span className="about-signature" aria-hidden="true">Com carinho, Jeni.</span>
    </div>
    <div className="about-copy">
      <p className="eyebrow">A profissional por trás do cuidado</p>
      <h2>Muito além da beleza,<br /><em>uma experiência<br className="desktop-break" /> de cuidado.</em></h2>
      <p>Sou Jeniffer Souza, a Jeni. Meu trabalho é valorizar a beleza de um olhar que é só seu.</p>
      <p>Em Rio Branco, trabalho com design de sobrancelhas e Cílios Look Francês. Do desenho ao acabamento, a proposta é dar destaque à sua expressão, respeitando a sua essência.</p>
      <a className="text-link" href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Vamos encontrar o seu olhar?<ArrowIcon diagonal /></a>
      <div className="about-byline"><span className="little-rule" /><span>Jeniffer Souza<small>Jeni — Arte no Olhar</small></span></div>
    </div>
  </section>;
}

function ServicesSection({ selectedService, onSelect }: { selectedService: Service; onSelect: (service: Service) => void }) {
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(selectedService.id);
  const presentation = servicePresentation[selectedService.id];
  return <section className="services-wrap" id="servicos">
    <div className="section services-section" data-reveal>
      <div className="section-heading services-heading"><div><p className="eyebrow">Procedimentos & cuidados</p><h2>Pequenos detalhes.<br /><em>Uma nova forma de se ver.</em></h2></div><p>Escolha o cuidado que combina com você.<br />O próximo passo é reservar o seu momento.</p></div>
      <div className="services-layout">
        <div className="service-list">
          {services.map((service, index) => {
            const active = expandedServiceId === service.id;
            const detail = servicePresentation[service.id];
            const title = service.category === "combo" ? "Henna + Look Francês" : service.id === "design-sobrancelhas-henna" ? "Design com henna" : service.name;
            return <article className={`service-item${active ? " is-selected" : ""}`} key={service.id}>
              <h3><button className="service-toggle" type="button" aria-expanded={active} aria-controls={`service-${service.id}`} onClick={() => { onSelect(service); setExpandedServiceId(active ? null : service.id); }}><span className="service-number">0{index + 1}</span><span className="service-name">{title}{service.category === "combo" && <small>O cuidado completo</small>}</span><span className="service-price">{formatPrice(service.price)}</span><span className="service-plus" aria-hidden="true">{active ? "−" : "+"}</span></button></h3>
              <div id={`service-${service.id}`} className="service-detail" hidden={!active}>
                <p>{service.description}</p><ul className="service-features">{detail.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <a className="text-link" href={buildWhatsAppUrl(service)} target="_blank" rel="noopener noreferrer">Agendar este procedimento<ArrowIcon diagonal /></a>
              </div>
            </article>;
          })}
          <p className="services-note">Seu horário é combinado diretamente com a Jeni pelo WhatsApp.</p>
        </div>
        <figure className="service-feature" aria-live="polite">
          <div className="service-photo" key={selectedService.id}><Image src={presentation.image} alt={presentation.alt} fill sizes="(min-width: 1200px) 450px, (min-width: 768px) 40vw, 100vw" /><span className="service-photo-label">O toque Jeni</span></div>
          <figcaption><span>{presentation.detail}</span><small>Resultado real · Arte no Olhar</small></figcaption>
        </figure>
      </div>
    </div>
  </section>;
}

function ExperienceSection() {
  const values = [
    { number: "01", title: "Sua expressão, em primeiro lugar.", text: "Design de sobrancelhas que valoriza o formato natural e a identidade do seu olhar." },
    { number: "02", title: "Beleza nos pequenos detalhes.", text: "Do desenho das sobrancelhas ao realce dos cílios, um acabamento delicado faz a diferença." },
    { number: "03", title: "Uma conversa antes do cuidado.", text: "Fale diretamente com a Jeni para escolher o procedimento e combinar seu horário." },
  ];
  return <section className="experience-section" aria-labelledby="experience-title" data-reveal><div className="experience-intro"><p className="eyebrow">O jeito Jeni de cuidar</p><h2 id="experience-title">Feito para realçar.<br /><em>Pensado para você.</em></h2></div><div className="experience-values">{values.map((value) => <div className="experience-value" key={value.number}><span>{value.number}</span><h3>{value.title}</h3><p>{value.text}</p></div>)}</div></section>;
}

function ContactSection() {
  return <section className="contact-section" id="contato" data-reveal>
    <div className="contact-ornament" aria-hidden="true"><svg viewBox="0 0 80 42" fill="none"><path d="M4 25C22 2 58 2 76 25M10 18 4 9m21 0-2-8m32 8 2-8m13 17 6-9M4 25c18 21 54 21 72 0" stroke="currentColor" strokeWidth="1" /><circle cx="40" cy="25" r="12" stroke="currentColor" /></svg></div>
    <p className="eyebrow">Seu próximo momento de autocuidado</p>
    <h2>Permita-se<br /><em>esse momento.</em></h2>
    <p className="contact-copy">Reserve um tempo para você. Vamos encontrar o cuidado que valoriza a sua beleza e faz o seu olhar se destacar.</p>
    <a className="button button-light" href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Quero agendar meu horário<ArrowIcon /></a>
    <span className="contact-note"><WhatsAppIcon />Uma conversa com a Jeni é o primeiro passo.</span>
  </section>;
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Brand footer /><p>Beleza que valoriza a sua essência.</p></div><div className="footer-nav"><p className="footer-label">Explore</p><nav aria-label="Navegação do rodapé">{navigation.slice(1).map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</nav></div><div className="footer-contact"><p className="footer-label">Vamos nos encontrar</p><a href={business.instagramUrl} target="_blank" rel="noopener noreferrer"><InstagramIcon />@jeniffer_arte_no_olhar<ArrowIcon diagonal /></a><a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Converse pelo WhatsApp<ArrowIcon diagonal /></a><span><LocationIcon />{business.location}</span></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Jeni — Arte no Olhar. Todos os direitos reservados.</p><span>Feito com cuidado, em cada detalhe.</span><a href="#inicio">Voltar ao topo<ArrowIcon /></a></div></footer>;
}
