function App() {
  const [route, setRoute] = React.useState(() => localStorage.getItem("m60route") || "home");
  const navigate = (r) => { setRoute(r); localStorage.setItem("m60route", r); window.scrollTo(0,0); };
  const top = route.split(":")[0];
  return (
    <div className="m60-app">
      <Header onNavigate={navigate} route={top}/>
      <main>
        {top==="home" && (<>
          <Hero onNavigate={navigate}/>
          <PillarTiles/>
          <ServicesBlock/>
          <CuideBand onNavigate={navigate}/>
          <UnitsSection onNavigate={navigate}/>
          <ReviewsSection/>
        </>)}
        {top==="agendar" && <SchedulePage onNavigate={navigate}/>}
        {top==="contato" && <ContactPage onNavigate={navigate}/>}
        {top==="unidade" && <UnitDetailPage unitKey={route.split(":")[1]} onNavigate={navigate}/>}
        {["convenios","lifecode","saber","atividades","paciente"].includes(top) && (
          <section className="m60-page">
            <div className="m60-page-head">
              <div className="m60-breadcrumb"><a onClick={()=>navigate("home")}>Início</a> <span>›</span> {top}</div>
              <h1 className="m60-page-h" style={{textTransform:"capitalize"}}>{top}</h1>
              <p className="m60-page-sub">Esta seção será desenvolvida. Para mais informações, entre em contato pelo telefone {M60_PHONE}.</p>
            </div>
          </section>
        )}
      </main>
      <Footer onNavigate={navigate}/>
      <WhatsFab/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
