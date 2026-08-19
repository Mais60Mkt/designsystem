function SchedulePage({ onNavigate }) {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState({ name:"", phone:"", unit:"usa", service:"consulta", date:"2026-04-28", time:"10:00", notes:"" });
  const set = (k, v) => setForm(f => ({...f, [k]: v}));
  const times = ["08:00","09:00","10:00","11:00","14:00","15:00","16:00"];

  return (
    <section className="m60-page">
      <div className="m60-page-head">
        <div className="m60-breadcrumb"><a onClick={()=>onNavigate("home")}>Início</a> <span>›</span> Agendar Consulta</div>
        <h1 className="m60-page-h">Agendar Consulta</h1>
        <p className="m60-page-sub">Em poucos passos, reserve seu horário com um de nossos especialistas. Se preferir, ligue para {M60_PHONE}.</p>
      </div>

      <div className="m60-schedule">
        <ol className="m60-steps">
          {["Dados","Unidade","Horário","Confirmação"].map((s, i) => (
            <li key={s} className={"m60-step" + (step===i+1 ? " is-active":"") + (step>i+1 ? " is-done":"")}>
              <span className="m60-step-n">{step>i+1 ? "✓" : i+1}</span><span className="m60-step-l">{s}</span>
            </li>
          ))}
        </ol>

        <div className="m60-schedule-card">
          {step===1 && (
            <div className="m60-form">
              <label>Seu nome completo<input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Maria da Silva"/></label>
              <label>Telefone / WhatsApp<input value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="(31) 99999‑9999"/></label>
              <label className="m60-full">Este agendamento é para<select value={form.service} onChange={e=>set("service",e.target.value)}>
                <option value="consulta">Consulta médica (Geriatria)</option>
                <option value="fisio">Fisioterapia</option>
                <option value="nutri">Nutrição</option>
                <option value="psico">Psicologia</option>
              </select></label>
            </div>
          )}
          {step===2 && (
            <div className="m60-unit-picker">
              {M60_UNITS.map(u => (
                <label key={u.key} className={"m60-unit-pick" + (form.unit===u.key ? " is-selected" : "")}>
                  <input type="radio" name="unit" checked={form.unit===u.key} onChange={()=>set("unit",u.key)}/>
                  <div>
                    <div className="m60-unit-pick-name">{u.name} <span className="m60-unit-code">({u.code})</span></div>
                    <div className="m60-unit-pick-sub">{u.addr} · {u.area}</div>
                    <div className="m60-unit-pick-sub">{u.hours}</div>
                  </div>
                </label>
              ))}
            </div>
          )}
          {step===3 && (
            <div className="m60-form">
              <label>Data<input type="date" value={form.date} onChange={e=>set("date",e.target.value)}/></label>
              <label className="m60-full">Horário disponível
                <div className="m60-time-grid">
                  {times.map(t => (
                    <button type="button" key={t} className={"m60-time" + (form.time===t ? " is-selected":"")} onClick={()=>set("time",t)}>{t}</button>
                  ))}
                </div>
              </label>
              <label className="m60-full">Alguma observação? (opcional)<textarea rows="3" value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="Ex.: preciso de acompanhamento de transporte."/></label>
            </div>
          )}
          {step===4 && (
            <div className="m60-confirm">
              <div className="m60-confirm-ic"><IcoCheck size={36}/></div>
              <h3 className="m60-confirm-h">Tudo certo, {form.name || "paciente"}.</h3>
              <p className="m60-confirm-sub">Enviamos uma confirmação para {form.phone || "seu WhatsApp"}. Nossa equipe retorna em breve.</p>
              <dl className="m60-confirm-list">
                <dt>Serviço</dt><dd>{{consulta:"Geriatria",fisio:"Fisioterapia",nutri:"Nutrição",psico:"Psicologia"}[form.service]}</dd>
                <dt>Unidade</dt><dd>{M60_UNITS.find(u=>u.key===form.unit).name}</dd>
                <dt>Data</dt><dd>{form.date} · {form.time}</dd>
              </dl>
            </div>
          )}

          <div className="m60-schedule-nav">
            {step>1 && step<4 && <button className="m60-btn m60-btn-soft" onClick={()=>setStep(step-1)}>Voltar</button>}
            {step<4 && <button className="m60-btn m60-btn-primary" onClick={()=>setStep(step+1)}>{step===3 ? "Confirmar" : "Continuar"}</button>}
            {step===4 && <button className="m60-btn m60-btn-primary" onClick={()=>onNavigate("home")}>Voltar ao início</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactPage({ onNavigate }) {
  return (
    <section className="m60-page">
      <div className="m60-page-head">
        <div className="m60-breadcrumb"><a onClick={()=>onNavigate("home")}>Início</a> <span>›</span> Contato</div>
        <h1 className="m60-page-h">Fale com a gente</h1>
        <p className="m60-page-sub">Tire suas dúvidas sobre serviços, convênios e agendamentos. Respondemos em até 1 dia útil.</p>
      </div>
      <div className="m60-contact">
        <div className="m60-contact-form">
          <div className="m60-form">
            <label>Nome<input placeholder="Seu nome"/></label>
            <label>Telefone<input placeholder="(31) 99999‑9999"/></label>
            <label className="m60-full">Email<input placeholder="seu@email.com.br"/></label>
            <label className="m60-full">Assunto<select><option>Agendamento de consulta</option><option>Convênios aceitos</option><option>Trabalhe conosco</option><option>Outro</option></select></label>
            <label className="m60-full">Mensagem<textarea rows="4" placeholder="Como podemos ajudar?"/></label>
          </div>
          <button className="m60-btn m60-btn-primary m60-btn-lg">Enviar mensagem</button>
        </div>
        <aside className="m60-contact-aside">
          <h5 className="m60-foot-h">Contatos diretos</h5>
          <ul className="m60-foot-info">
            <li><span className="m60-foot-ic"><IcoPhone size={16}/></span><div><strong>Telefone / WhatsApp</strong><br/>{M60_PHONE}</div></li>
            <li><span className="m60-foot-ic"><IcoMail size={16}/></span><div><strong>Email</strong><br/>contato@mais60.com.br</div></li>
            <li><span className="m60-foot-ic"><IcoClock size={16}/></span><div><strong>Horário</strong><br/>Consultar por unidade</div></li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

function UnitDetailPage({ unitKey, onNavigate }) {
  const u = M60_UNITS.find(x=>x.key===unitKey) || M60_UNITS[0];
  return (
    <section className="m60-page">
      <div className="m60-page-head">
        <div className="m60-breadcrumb"><a onClick={()=>onNavigate("home")}>Início</a> <span>›</span> Unidades <span>›</span> {u.name}</div>
        <h1 className="m60-page-h">Unidade {u.name} <span className="m60-unit-code">({u.code})</span></h1>
        <p className="m60-page-sub">{u.addr} · {u.area}</p>
      </div>
      <div className="m60-unit-detail">
        <div className="m60-unit-photo" style={{background:"url(../../assets/cuide-saude-bg.jpg) center/cover"}}/>
        <div className="m60-unit-info">
          <h3 className="m60-h3">Horário de atendimento</h3>
          <p className="m60-p">{u.hours}</p>
          <h3 className="m60-h3">Especialidades</h3>
          <ul className="m60-tick-list">
            <li><IcoCheck size={16}/> Geriatria</li>
            <li><IcoCheck size={16}/> Nutrição</li>
            <li><IcoCheck size={16}/> Fisioterapia</li>
            <li><IcoCheck size={16}/> Psicologia</li>
            <li><IcoCheck size={16}/> Pronto Cuidar 24h</li>
          </ul>
          <button className="m60-btn m60-btn-primary m60-btn-lg" onClick={()=>onNavigate("agendar")}>Agendar nesta unidade</button>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { SchedulePage, ContactPage, UnitDetailPage });
