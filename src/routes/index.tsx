import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, Instagram, Menu, MessageCircle, X, ZoomIn } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Black Ink Tattoo — Sua pele. Sua história. Sua arte." },
      { name: "description", content: "Tatuagens autorais, fine line, blackwork, realismo e piercings. Descubra a arte da Black Ink Tattoo." },
      { property: "og:title", content: "Black Ink Tattoo" },
      { property: "og:description", content: "Arte autoral, técnica e personalidade em cada detalhe." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const services = [
  { n: "01", title: "Tatuagens autorais", desc: "Projetos exclusivos criados a partir da sua história, referências e personalidade.", tag: "ARTE SOB MEDIDA", image: "photo-1565058379802-bbe93b2f703a" },
  { n: "02", title: "Fine line", desc: "Traços delicados, precisão nos detalhes e desenhos que dizem muito com pouco.", tag: "PRECISÃO", image: "photo-1611501275019-9b5cda994e8d" },
  { n: "03", title: "Blackwork", desc: "Contraste, preenchimento e composição marcante em preto profundo.", tag: "CONTRASTE", image: "photo-1590246814883-57c511e4e5a3" },
  { n: "04", title: "Realismo", desc: "Texturas e profundidade em composições cheias de expressão.", tag: "HIPERDETALHE", image: "photo-1619451334792-150fd785ee74" },
  { n: "05", title: "Piercings", desc: "Estilo e atitude com orientação cuidadosa e atenção à segurança.", tag: "PERSONALIDADE", image: "photo-1612198188060-c7c2a3b66eae" },
];

const works = [
  { title: "Black composition", style: "BLACKWORK", image: "photo-1565058379802-bbe93b2f703a" },
  { title: "Fine details", style: "FINE LINE", image: "photo-1611501275019-9b5cda994e8d" },
  { title: "Dark realism", style: "REALISMO", image: "photo-1619451334792-150fd785ee74" },
  { title: "Ink culture", style: "AUTORAL", image: "photo-1590246814883-57c511e4e5a3" },
  { title: "Line & form", style: "FINE LINE", image: "photo-1598371839696-5c5bb00bdc28" },
  { title: "Personal marks", style: "AUTORAL", image: "photo-1612198188060-c7c2a3b66eae" },
];
const filters = ["TODOS", "BLACKWORK", "FINE LINE", "REALISMO", "AUTORAL"];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [filter, setFilter] = useState("TODOS");
  const [selectedWork, setSelectedWork] = useState<(typeof works)[number] | null>(null);
  const [service, setService] = useState("Tatuagem personalizada");
  const [sent, setSent] = useState(false);
  const visibleWorks = useMemo(() => filter === "TODOS" ? works : works.filter((w) => w.style === filter), [filter]);

  const openBooking = (name?: string) => {
    if (name) setService(name);
    setSent(false);
    setBookingOpen(true);
  };

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Black Ink Tattoo início"><span className="brand-mark">B<span>I</span></span><span className="brand-name">BLACK INK<small>TATTOO STUDIO</small></span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>SERVIÇOS</a><a href="#portfolio" onClick={() => setMenuOpen(false)}>PORTFÓLIO</a><a href="#studio" onClick={() => setMenuOpen(false)}>O STUDIO</a>
          <button className="nav-cta" onClick={() => openBooking()}>AGENDAR SESSÃO <ArrowUpRight size={15} /></button>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-image" />
          <div className="hero-vignette" />
          <div className="hero-content">
            <div className="eyebrow"><span /> ESTÚDIO DE TATUAGEM & PIERCING <span /></div>
            <p className="hero-kicker">ARTE QUE FICA.</p>
            <h1>SUA PELE.<br /><em>SUA HISTÓRIA.</em><br />SUA ARTE<span className="red-dot">.</span></h1>
            <p className="hero-copy">Arte autoral, técnica e personalidade<br className="desktop-break" /> em cada detalhe.</p>
            <div className="hero-actions"><a className="button button-red" href="#portfolio">EXPLORE NOSSO TRABALHO <ArrowUpRight size={17} /></a><button className="button button-outline" onClick={() => openBooking()}>AGENDAR SESSÃO <ArrowRight size={17} /></button></div>
          </div>
          <div className="hero-side-note">INK IS FOREVER — MAKE IT YOURS</div>
          <div className="hero-bottom"><span>01 / 05</span><span className="hero-line" /><span>DESLIZE PARA EXPLORAR <ArrowDown size={14} /></span></div>
          <div className="hero-stamp">B<br /><span>I</span><br />K</div>
        </section>

        <div className="ticker"><div className="ticker-track">{Array.from({length: 4}).map((_, i) => <span key={i}>ARTE AUTORAL <b>✳</b> IDENTIDADE <b>✳</b> TÉCNICA <b>✳</b> ATITUDE <b>✳</b> BLACK INK <b>✳</b></span>)}</div></div>

        <section className="intro section-wrap" id="studio">
          <div className="section-index">01 — NOSSA ESSÊNCIA</div>
          <div className="intro-grid"><h2>MAIS QUE<br /><span>TINTA NA PELE.</span></h2><div className="intro-text"><p className="lead">Cada tatuagem carrega um significado. Cada traço tem uma intenção.</p><p>A Black Ink é um espaço para transformar ideias em arte, com personalidade, cuidado e respeito à individualidade de cada pessoa.</p><a href="#servicos" className="text-link">CONHEÇA NOSSO TRABALHO <ArrowUpRight size={16}/></a></div></div>
          <div className="intro-rule"><span>BLACK INK TATTOO STUDIO</span><span>EST. 2026</span></div>
        </section>

        <section className="services section-wrap" id="servicos">
          <div className="section-heading"><div><div className="section-index">02 — O QUE FAZEMOS</div><h2>EXPRESSÃO<br /><span>SEM LIMITES.</span></h2></div><p>Do primeiro esboço ao último detalhe, sua ideia ganha forma com técnica e identidade.</p></div>
          <div className="service-grid">{services.map((item) => <article className="service-card" key={item.n} onClick={() => openBooking(item.title)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && openBooking(item.title)}>
            <div className="service-photo" style={{backgroundImage: `url(https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=85)`}}><span className="service-number">{item.n}</span><span className="service-arrow"><ArrowUpRight /></span></div>
            <div className="service-info"><span className="micro-label">{item.tag}</span><h3>{item.title}</h3><p>{item.desc}</p><button onClick={(e) => { e.stopPropagation(); openBooking(item.title); }}>AGENDAR <ArrowRight size={14}/></button></div>
          </article>)}</div>
        </section>

        <section className="portfolio section-wrap" id="portfolio">
          <div className="section-heading portfolio-heading"><div><div className="section-index">03 — GALERIA DE ARTE</div><h2>TRABALHOS QUE<br /><span>FALAM POR SI.</span></h2></div><p>Uma seleção visual de estilos, ideias e possibilidades. O portfólio real do estúdio poderá ser inserido nesta galeria.</p></div>
          <div className="filter-row">{filters.map((f) => <button key={f} className={filter === f ? "filter active" : "filter"} onClick={() => setFilter(f)}>{f}</button>)}</div>
          <div className="work-grid">{visibleWorks.map((work, i) => <button className={`work-card work-${i % 3}`} key={work.title} onClick={() => setSelectedWork(work)}><img src={`https://images.unsplash.com/${work.image}?auto=format&fit=crop&w=1000&q=85`} alt={`Referência visual de estilo ${work.style.toLowerCase()}`} loading="lazy"/><span className="work-overlay"><span>{work.style}</span><strong>{work.title}</strong><ZoomIn size={20}/></span></button>)}</div>
          <p className="gallery-note">IMAGENS ILUSTRATIVAS DE REFERÊNCIA — SUBSTITUIR PELOS TRABALHOS AUTORAIS DO ESTÚDIO.</p>
        </section>

        <section className="quote-band"><div className="quote-mark">“</div><p>SEU CORPO. SUAS REGRAS.<br /><em>SUA ARTE.</em></p><span>BLACK INK — PERSONALIDADE EM CADA TRAÇO</span></section>

        <section className="booking-section section-wrap">
          <div className="booking-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><span className="booking-monogram">BI</span><span className="booking-art-caption">MAKE YOUR<br/>MARK.</span></div>
          <div className="booking-copy"><div className="section-index">04 — SEU PRÓXIMO CAPÍTULO</div><h2>SUA IDEIA.<br /><span>NOSSA ARTE.</span></h2><p>Tem uma ideia na cabeça? Vamos conversar sobre seu próximo projeto.</p><button className="button button-red" onClick={() => openBooking()}>COMECE SEU PROJETO <ArrowUpRight size={17}/></button></div>
        </section>
      </main>

      <footer className="footer"><div className="footer-top"><a className="brand" href="#inicio"><span className="brand-mark">B<span>I</span></span><span className="brand-name">BLACK INK<small>TATTOO STUDIO</small></span></a><p>SUA PELE. SUA HISTÓRIA. SUA ARTE.</p><a className="back-top" href="#inicio">VOLTAR AO TOPO ↑</a></div><div className="footer-bottom"><span>© 2026 BLACK INK TATTOO. TODOS OS DIREITOS RESERVADOS.</span><span>ARTE AUTORAL • TÉCNICA • IDENTIDADE</span><a href="https://instagram.com/" target="_blank" rel="noreferrer"><Instagram size={15}/> INSTAGRAM</a></div></footer>

      <a className="whatsapp-float" href="https://wa.me/5562994897943?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20o%20trabalho%20da%20Black%20Ink%20Tattoo." target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={22}/><span>FALE COM A GENTE</span></a>

      {bookingOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setBookingOpen(false)}><section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title"><button className="modal-close" onClick={() => setBookingOpen(false)} aria-label="Fechar"><X/></button>{sent ? <div className="modal-success"><Check size={38}/><h2>QUASE LÁ.</h2><p>O formulário visual está pronto. Para receber e confirmar solicitações reais, ainda precisamos conectar o sistema ao banco de dados e configurar o contato oficial do estúdio.</p><button className="button button-red" onClick={() => setBookingOpen(false)}>FECHAR</button></div> : <><div className="section-index">BLACK INK — AGENDAMENTO</div><h2 id="booking-title">VAMOS CRIAR<br/><span>SUA PRÓXIMA ARTE.</span></h2><p className="modal-intro">Conte um pouco sobre o projeto. A equipe poderá avaliar a ideia e retornar para combinar os detalhes.</p><form onSubmit={(e) => {e.preventDefault(); const data = new FormData(e.currentTarget); const message = ["Olá, Black Ink Tattoo! Gostaria de solicitar um orçamento/agendamento.","Nome: " + String(data.get("name") || ""),"Telefone: " + String(data.get("phone") || ""),"Serviço: " + service,"Ideia: " + String(data.get("idea") || "")].join("\\n"); window.open("https://wa.me/5562994897943?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer"); setSent(true);}}><label>SEU NOME<input name="name" required placeholder="Como podemos te chamar?"/></label><div className="form-two"><label>TELEFONE<input name="phone" required type="tel" placeholder="(00) 00000-0000"/></label><label>SERVIÇO<select value={service} onChange={(e) => setService(e.target.value)}><option>Tatuagem personalizada</option>{services.map((s) => <option key={s.n}>{s.title}</option>)}</select></label></div><label>DESCREVA SUA IDEIA<textarea name="idea" required rows={3} placeholder="Estilo, referências, região do corpo e tamanho aproximado..."/></label><p className="form-hint">Sua solicitação será enviada pelo WhatsApp. A equipe confirmará orçamento e disponibilidade diretamente com você.</p><button className="button button-red submit-button" type="submit">ENVIAR PELO WHATSAPP <ArrowUpRight size={17}/></button></form></>}</section></div>}

      {selectedWork && <div className="lightbox" role="presentation" onClick={() => setSelectedWork(null)}><button className="lightbox-close" aria-label="Fechar"><X/></button><img src={`https://images.unsplash.com/${selectedWork.image}?auto=format&fit=crop&w=1400&q=90`} alt={selectedWork.title}/><div><span>{selectedWork.style}</span><h3>{selectedWork.title}</h3></div></div>}
    </div>
  );
}
