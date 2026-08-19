function Footer({ onNavigate }) {
  const links = [
    ["Quem somos","home"],["Convênios","convenios"],["Lifecode","lifecode"],
    ["Mais 60 Saber","saber"],["Grupos de Atividades","atividades"],
    ["Contato","contato"],["Perguntas Frequentes","home"],
    ["Trabalhe conosco","home"],["Investidores","home"],["Intranet","home"]
  ];
  return (
    <footer className="m60-footer">
      <div className="m60-footer-inner">
        <div className="m60-footer-col m60-footer-brand">
          <div className="m60-footer-logo">
            <img src="../../assets/logo-mais60.png" alt="mais60"/>
          </div>
          <p className="m60-p-sm m60-foot-muted">
            Uma rede de clínicas dedicada à saúde dos maiores de 60 anos.
          </p>
        </div>

        <div className="m60-footer-col">
          <h5 className="m60-foot-h">Links Úteis</h5>
          <ul className="m60-foot-ul">
            {links.map(([l,id]) => <li key={l}><a onClick={()=>onNavigate(id)}>{l}</a></li>)}
          </ul>
        </div>

        <div className="m60-footer-col">
          <h5 className="m60-foot-h">Informações</h5>
          <ul className="m60-foot-info">
            <li><span className="m60-foot-ic"><IcoPin size={16}/></span><div><strong>Endereço</strong><br/>Ver nossas unidades</div></li>
            <li><span className="m60-foot-ic"><IcoPhone size={16}/></span><div><strong>Telefone / WhatsApp</strong><br/>{M60_PHONE}</div></li>
            <li><span className="m60-foot-ic"><IcoMail size={16}/></span><div><strong>Email</strong><br/>contato@mais60.com.br</div></li>
            <li><span className="m60-foot-ic"><IcoClock size={16}/></span><div><strong>Horário</strong><br/>Consultar por unidade</div></li>
          </ul>
        </div>

        <div className="m60-footer-col m60-footer-cta">
          <h5 className="m60-foot-h">Links Importantes</h5>
          <ul className="m60-foot-ul">
            <li><a>Política de privacidade</a></li>
            <li><a>Termos de uso</a></li>
          </ul>
          <button className="m60-btn m60-btn-footer" onClick={()=>onNavigate("agendar")}>Quero Contratar</button>
        </div>
      </div>
      <div className="m60-copyright">
        <span>Copyright © mais60</span>
        <span className="m60-qartt">Qartt</span>
      </div>
    </footer>
  );
}
Object.assign(window, { Footer });
