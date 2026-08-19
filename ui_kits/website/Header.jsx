// Header: thin utility bar + main nav with logo and CTA.
function UtilityBar() {
  return (
    <div className="m60-utility">
      <div className="m60-util-row">
        <a className="m60-util-link"><IcoPhone size={14}/> Atendimento: {M60_PHONE}</a>
        <a className="m60-util-link"><IcoPin size={14}/> Ver nossas unidades</a>
        <span className="m60-util-social">
          <a aria-label="Instagram"><SocialIG/></a>
          <a aria-label="Facebook"><SocialFB/></a>
          <a aria-label="YouTube"><SocialYT/></a>
        </span>
      </div>
    </div>
  );
}

function MainNav({ onNavigate, route="home" }) {
  const items = [
    { id:"home",       label:"Institucional", chev:true },
    { id:"convenios",  label:"Convênios",     chev:true },
    { id:"lifecode",   label:"Lifecode",      chev:false },
    { id:"saber",      label:"Mais60 Saber",  chev:false },
    { id:"atividades", label:"Atividades",    chev:true },
    { id:"contato",    label:"Contato",       chev:false },
  ];
  return (
    <nav className="m60-nav">
      <a className="m60-nav-logo" onClick={()=>onNavigate("home")}>
        <img src="../../assets/logo-mais60.png" alt="mais60"/>
      </a>
      <ul className="m60-nav-list">
        {items.map(it => (
          <li key={it.id}
              className={"m60-nav-item" + (route===it.id ? " is-active" : "")}
              onClick={()=>onNavigate(it.id)}>
            {it.label}{it.chev && <IcoChev size={12}/>}
          </li>
        ))}
        <li>
          <button className="m60-btn m60-btn-header" onClick={()=>onNavigate("agendar")}>
            Quero Contratar
          </button>
        </li>
      </ul>
    </nav>
  );
}

function Header({ onNavigate, route }) {
  return (
    <header className="m60-header">
      <UtilityBar/>
      <MainNav onNavigate={onNavigate} route={route}/>
    </header>
  );
}

Object.assign(window, { Header, MainNav, UtilityBar });
