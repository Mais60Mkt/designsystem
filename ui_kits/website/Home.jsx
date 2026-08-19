function Hero({ onNavigate }) {
  const slides = [
    { eyebrow:"Bem‑vindo à mais60",
      title:"Tenha tudo em um só lugar com\nvárias especialidades e apoio 24h." },
    { eyebrow:"Cuidado especializado",
      title:"Procurando por um especialista\npara seu familiar?" },
  ];
  const [i, setI] = React.useState(0);
  const prev = () => setI((i - 1 + slides.length) % slides.length);
  const next = () => setI((i + 1) % slides.length);
  const s = slides[i];
  return (
    <section className="m60-hero">
      <div className="m60-hero-bg"/>
      <div className="m60-hero-inner">
        <div className="m60-hero-copy">
          <div className="m60-hero-eyebrow">{s.eyebrow}</div>
          <h1 className="m60-hero-title">{s.title}</h1>
          <div className="m60-hero-ctas">
            <button className="m60-btn m60-btn-primary m60-btn-lg" onClick={()=>onNavigate("agendar")}>Quero saber como funciona</button>
            <button className="m60-btn m60-btn-green m60-btn-lg" onClick={()=>onNavigate("contato")}>
              <IcoHeart size={18}/> Falar com Consultor
            </button>
          </div>
        </div>
        <div className="m60-hero-photo">
          <img src="../../assets/hero-acompanhamento.png" alt=""/>
        </div>
      </div>
      <div className="m60-hero-arrows">
        <button onClick={prev} aria-label="Anterior">‹</button>
        <button onClick={next} aria-label="Próximo">›</button>
      </div>
    </section>
  );
}

function PillarTiles() {
  const tiles = [
    { eyebrow:"ASSISTÊNCIA", bg:"var(--m60-green-500)",  label:"mais60 essencial" },
    { eyebrow:"TECNOLOGIA",  bg:"var(--m60-purple-600)", label:"Lifecode" },
    { eyebrow:"EDUCAÇÃO",    bg:"var(--m60-purple-700)", label:"Mais60 Saber" },
  ];
  return (
    <section className="m60-pillars">
      {tiles.map(t => (
        <div key={t.eyebrow} className="m60-pillar" style={{background:t.bg}}>
          <span className="m60-pillar-eyebrow">{t.eyebrow}</span>
          <span className="m60-pillar-label">{t.label}</span>
        </div>
      ))}
    </section>
  );
}

function ServicesBlock() {
  const services = [
    { icon:"../../assets/icon-educador-fisico.svg", svg:true,
      t:"Educador Físico",   d:"Profissionais capacitados para promover atividades físicas personalizadas" },
    { icon:"../../assets/service-nutricionista.jpg",
      t:"Nutricionista",     d:"Planos alimentares balanceados e personalizados." },
    { icon:"../../assets/icon-fisioterapia.svg", svg:true,
      t:"Fisioterapia",      d:"Oferecemos tratamentos de fisioterapia para ajudar público +60." },
    { icon:"../../assets/service-psicologo.jpg",
      t:"Psicólogo",         d:"Ajudar os pacientes a lidar com questões de saúde mental." },
    { icon:"../../assets/service-medico.jpg",
      t:"Médico de Referência", d:"Monitoramento de perto da saúde e as necessidades médicas dos clientes." },
    { icon:"../../assets/service-pronto-cuidar.jpg",
      t:"Pronto Cuidar",     d:"Atendimento de emergência 24 horas para garantir assistência imediata." },
    { icon:"../../assets/icon-educador-fisico.svg", svg:true,
      t:"Enfermeiro Navegador", d:"Nossos enfermeiros especializados fornecem suporte e orientação contínuos." },
    { icon:"../../assets/icon-fisioterapia.svg", svg:true,
      t:"Terapeuta Ocupacional", d:"Apoio na manutenção das capacidades físicas, cognitivas e emocionais." },
  ];
  return (
    <section className="m60-services">
      <div className="m60-services-intro m60-card-plain">
        No nosso pacote de cuidados você terá um médico e um enfermeiro de referência.<br/>
        Caso tenha necessidade de outros atendimentos, você poderá ser direcionado para:
      </div>
      <div className="m60-services-card">
        <div className="m60-services-grid">
          {services.map(s => (
            <div key={s.t} className="m60-service">
              <div className="m60-service-ic">
                <img src={s.icon} alt="" className={s.svg ? "m60-svg-ico" : "m60-photo-chip"}/>
              </div>
              <h3 className="m60-service-t">{s.t}</h3>
              <p className="m60-service-d">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="m60-services-claim">
          <strong>Sem limite de consultas ou coparticipação.</strong>
        </div>
      </div>
    </section>
  );
}

function CuideBand({ onNavigate }) {
  return (
    <section className="m60-cuide">
      <div className="m60-cuide-copy">
        <div className="m60-cuide-accent">Acolhemos com amor</div>
        <h2 className="m60-cuide-title">Cuide da sua saúde<br/>com a mais60</h2>
        <p className="m60-cuide-sub">Entregamos a melhor experiência para o paciente, sua família e o cuidador.</p>
        <div className="m60-cuide-ctas">
          <button className="m60-btn m60-btn-primary" onClick={()=>onNavigate("agendar")}>
            <IcoArrow size={16}/> Quero Contratar
          </button>
          <button className="m60-btn m60-btn-soft" onClick={()=>onNavigate("paciente")}>
            <IcoCheck size={16}/> Sou Paciente
          </button>
        </div>
      </div>
    </section>
  );
}

function UnitsSection({ onNavigate }) {
  return (
    <section className="m60-units">
      <h2 className="m60-section-h1">Nossas Unidades</h2>
      <p className="m60-section-sub">Saiba onde encontrar uma unidade da mais60 mais próxima de você.</p>
      <div className="m60-unit-row">
        {M60_UNITS.map(u => (
          <div key={u.key} className="m60-unit-card" onClick={()=>onNavigate("unidade:"+u.key)}>
            <h5 className="m60-unit-name">{u.name}<br/><span className="m60-unit-code">({u.code})</span></h5>
            <div className="m60-unit-row-ic"><IcoPin size={18}/><span>{u.addr}<br/>{u.area}</span></div>
            <div className="m60-unit-row-ic"><IcoClock size={18}/><span>{u.hours}</span></div>
            <div className="m60-unit-row-ic"><IcoPhone size={18}/><span>{M60_PHONE}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReviewsSection() {
  const revs = [
    { n:"Nnei Oliveira", d:"23/06/2025", q:"Foi excelente! A atuação do Senhor Nelson foi perfeita. Muito atencioso, paciente e assertivo, com explicações claras e objetivas." },
    { n:"Lenir Macedo",  d:"17/06/2025", q:"A mais60 tem um bom atendimento, tem muito carisma com o seu público‑alvo, tem boas terapias e eu me sinto muito acolhida." },
    { n:"Maria Consolação Trindade", d:"13/06/2025", q:"Estou muito FELIZ e agradecida à mais60 por proporcionar esta oportunidade de cuidados à saúde dos idosos." },
  ];
  const initials = (n) => n.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
  return (
    <section className="m60-reviews">
      <div className="m60-reviews-side">
        <div className="m60-reviews-eyebrow">EXCELENTE</div>
        <div className="m60-reviews-stars">★★★★★</div>
        <div className="m60-reviews-sub">Com base em 185 avaliações</div>
        <div className="m60-google-mark">Google</div>
        <h2 className="m60-reviews-h">Veja os comentários dos pacientes sobre a mais60.</h2>
      </div>
      <div className="m60-reviews-grid">
        {revs.map((r, idx) => (
          <div key={idx} className="m60-review-card">
            <div className="m60-review-top">
              <div className="m60-review-av" aria-hidden="true">{initials(r.n)}</div>
              <div className="m60-review-id"><div className="m60-review-name">{r.n}</div><div className="m60-review-date">{r.d}</div></div>
              <div className="m60-review-g" aria-hidden="true">G</div>
            </div>
            <div className="m60-review-stars">★★★★★</div>
            <p className="m60-review-quote">{r.q}</p>
          </div>
        ))}
      </div>
      <div className="m60-trust-badge"><strong>Certificado: Trustindex</strong> ⓘ</div>
    </section>
  );
}

function WhatsFab() {
  return (
    <button className="m60-whats-fab" aria-label="Fale conosco no WhatsApp">
      <IcoWhats size={34}/>
    </button>
  );
}

Object.assign(window, { Hero, PillarTiles, ServicesBlock, CuideBand, UnitsSection, ReviewsSection, WhatsFab });
