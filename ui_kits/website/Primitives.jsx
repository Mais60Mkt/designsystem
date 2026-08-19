// Shared UI bits for the Mais60 website kit.
// Loaded as a plain <script type="text/babel"> that exports to window.

const M60_PHONE = "(31) 2513-0552";
const M60_UNITS = [
  { key:"usa", name:"Santo Agostinho", code:"USA", addr:"R. Rio Grande do Sul, 1137", area:"Santo Agostinho — BH, MG", hours:"Seg–Sex: 7h às 19h" },
  { key:"use", name:"Santa Efigênia",  code:"USE", addr:"R. Padre Rolim, 850",        area:"Santa Efigênia — BH, MG",  hours:"Seg–Sex: 7h às 19h" },
  { key:"up",  name:"Pampulha",        code:"UP",  addr:"R. Arthur Itabirano, 262",    area:"Pampulha — BH, MG",       hours:"Seg–Sex: 8h às 18h" },
  { key:"ub",  name:"Betim",           code:"UB",  addr:"R. Mato Grosso, 926",         area:"Betim, MG",               hours:"Seg–Sex: 7h às 19h" },
  { key:"ubp", name:"Barro Preto",     code:"UBP", addr:"R. Juiz de Fora, 1071",       area:"Barro Preto — BH, MG",    hours:"Seg–Sex: 7h às 22h · Sáb: 7h às 13h" },
];

// Small inline icons (Lucide-style, 1.6px stroke) — light enough to match 300-weight type
function Ico({ d, size=20, stroke="currentColor", fill="none" }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>;
}
const IcoPin    = (p) => <Ico d="M20 10c0 6-8 13-8 13S4 16 4 10a8 8 0 0 1 16 0Z M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" {...p}/>;
const IcoClock  = (p) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
const IcoPhone  = (p) => <Ico d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7 13 13 0 0 0 .7 2.8 2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4 13 13 0 0 0 2.8.7 2 2 0 0 1 1.8 2Z" {...p}/>;
const IcoMail   = (p) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
const IcoChev   = (p) => <Ico d="m6 9 6 6 6-6" {...p}/>;
const IcoArrow  = (p) => <Ico d="M5 12h14 m-6-6 6 6-6 6" {...p}/>;
const IcoCheck  = (p) => <Ico d="m5 12 5 5L20 7" {...p}/>;
const IcoMenu   = (p) => <Ico d="M3 6h18 M3 12h18 M3 18h18" {...p}/>;
const IcoHeart  = (p) => <Ico d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" {...p}/>;
const IcoWhats  = (p) => <svg width={p.size||28} height={p.size||28} viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-1 1.2-.2.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2c-.2-.3 0-.5.1-.7l.5-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.7-1-2.3-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1-1.1 2.5 0 1.5 1.1 3 1.3 3.2.2.2 2.3 3.5 5.5 4.7.8.3 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.8-.8 2-1.5.3-.7.3-1.3.2-1.5-.1-.2-.3-.2-.6-.4ZM12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2Z"/></svg>;

// Colored social
function SocialIG(p){return <svg width={p.size||15} height={p.size||15} viewBox="0 0 24 24" fill="#ED1376"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.5 1 .4.5.7.9 1 1.5.1.4.3 1 .4 2.2 0 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c0 1.2-.3 1.8-.4 2.2-.3.6-.6 1-1 1.5-.5.4-.9.7-1.5 1-.4.1-1 .3-2.2.4-1.3 0-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2 0-1.8-.3-2.2-.4-.6-.3-1-.6-1.5-1-.4-.5-.7-.9-1-1.5-.1-.4-.3-1-.4-2.2 0-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.3-.6.6-1 1-1.5.5-.4.9-.7 1.5-1 .4-.1 1-.3 2.2-.4 1.3 0 1.7-.1 4.9-.1Zm0 6.6a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm6.2-1a1.1 1.1 0 1 0-2.2 0 1.1 1.1 0 0 0 2.2 0Z"/></svg>}
function SocialFB(p){return <svg width={p.size||15} height={p.size||15} viewBox="0 0 24 24" fill="#557DBC"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.8 3.7-3.8 1.1 0 2.2.2 2.2.2V8.6h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.5 2.9h-2.3V22A10 10 0 0 0 22 12Z"/></svg>}
function SocialYT(p){return <svg width={p.size||15} height={p.size||15} viewBox="0 0 24 24" fill="#FF0000"><path d="M23.5 6.5a3 3 0 0 0-2.1-2.1C19.5 4 12 4 12 4s-7.5 0-9.4.4A3 3 0 0 0 .5 6.5 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.5 3 3 0 0 0 2.1 2.1C4.5 20 12 20 12 20s7.5 0 9.4-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.5ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>}

Object.assign(window, {
  M60_PHONE, M60_UNITS,
  Ico, IcoPin, IcoClock, IcoPhone, IcoMail, IcoChev, IcoArrow, IcoCheck, IcoMenu, IcoHeart, IcoWhats,
  SocialIG, SocialFB, SocialYT
});
