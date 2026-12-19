import { useState } from "react";
import { usePageChoice } from "../usePageChoice";
import { useLanguage } from "../LanguageContext";
import { services } from "../serviceCatalog";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2,
});

function Charter({ es }) {
  const [total, setTotal] = useState(640);
  const [guests, setGuests] = useState(4);
  return (
    <div className="demo-scene demo-charter">
      <img src="/biscayne.webp" width="1536" height="1024" fetchPriority="high" alt="" />
      <span className="demo-brand">{es ? "BISCAYNE  /  VELEROS PRIVADOS" : "BISCAYNE  /  PRIVATE SAILS"}</span>
      <div className="charter-heading">
        {es ? "Un día" : "A day"}<br />
        <em>{es ? "en la bahía." : "on the bay."}</em>
      </div>
      <div className="charter-controls">
        <label>{es ? "Duración" : "Trip length"}
          <select value={total} onChange={e => setTotal(Number(e.target.value))}>
            {[[2,390],[4,640],[6,850]].map(([hours,price]) =>
              <option key={hours} value={price}>{hours} {es ? "horas" : "hours"}</option>)}
          </select>
        </label>
        <label>{es ? "Personas" : "Guests"}
          <select value={guests} onChange={e => setGuests(Number(e.target.value))}>
            {[1,2,3,4,5,6].map(number => <option key={number}>{number}</option>)}
          </select>
        </label>
        <output aria-live="polite">{usd.format(total)}
          <small>{usd.format(total / guests)} {es ? "c/u" : "each"}</small>
        </output>
      </div>
    </div>
  );
}

function PrintQuote({ es }) {
  const [count,setCount] = useState(500);
  const [cents,setCents] = useState(12);
  const [finish,setFinish] = useState(false);
  const stocks = [[12,"Classic matte","Mate clásico"],[18,"Extra thick","Extragrueso"],[23,"Cotton","Algodón"]];
  return (
    <div className="demo-scene demo-print">
      <div className="demo-brand">PAPER &amp; INK</div>
      <strong className="demo-project">{es ? "Tarjetas de visita" : "Business cards"}</strong>
      <div className="print-choices">
        <label>{es ? "Cantidad" : "Quantity"} <b>{count.toLocaleString("en-US")}</b>
          <input type="range" min="100" max="2000" step="100" value={count} onChange={e=>setCount(Number(e.target.value))} />
        </label>
        <label>{es ? "Papel" : "Paper stock"}
          <select value={cents} onChange={e=>setCents(Number(e.target.value))}>
            {stocks.map(([cost,en,name]) => <option key={cost} value={cost}>{es ? name : en}</option>)}
          </select>
        </label>
      </div>
      <label className="print-finish"><input type="checkbox" checked={finish} onChange={e=>setFinish(e.target.checked)}/>
        {es ? "Esquinas redondeadas" : "Rounded corners"} <b>+$15</b>
      </label>
      <output aria-live="polite"><span>{count} × {usd.format(cents/100)}{finish ? " + $15" : ""}</span>
        <b>{usd.format(count*cents/100 + (finish ? 15 : 0))}</b></output>
    </div>
  );
}

const months = [
  { names: ["January","Enero"], weeks: [2180,2820,2100,3150], orders: 82 },
  { names: ["February","Febrero"], weeks: [3140,2560,3700,4100], orders: 108 },
  { names: ["March","Marzo"], weeks: [3200,4050,3600,5150], orders: 125 },
];

function Dashboard({ es }) {
  const [month,setMonth] = useState(2);
  const { weeks, orders } = months[month];
  const total = weeks.reduce((a,b) => a+b,0);
  return (
    <div className="demo-scene demo-sales">
      <div className="sales-heading">
        <span className="demo-brand">NORTHLINE</span>
        <select aria-label={es ? "Mes" : "Month"} value={month} onChange={e=>setMonth(Number(e.target.value))}>
          {months.map(({names},i) => <option key={names[0]} value={i}>{names[es ? 1 : 0]}</option>)}
        </select>
      </div>
      <div className="sales-totals" aria-live="polite">
        <span>{es ? "Ventas" : "Sales"}<b>{usd.format(total)}</b></span>
        <span>{es ? "Pedidos" : "Orders"}<b>{orders}</b></span>
        <span>{es ? "Promedio" : "Avg. order"}<b>{usd.format(total/orders)}</b></span>
      </div>
      <div className="sales-bars">
        {weeks.map((value,i) =>
          <div key={i}><b>{usd.format(value)}</b><i style={{height: (value/60)+"%"}} />
            {es ? "Sem." : "Wk"} {i+1}
          </div>)}
      </div>
    </div>
  );
}

const inventory = [["BK-09", "12"],["pn-02","08"],["BK-09","12"],["CL-12","25"],["CL-12","28"]];
function Cleanup({ es }) {
  const [clean,setClean] = useState(false);
  const normalized = inventory.map(([sku,n]) => [sku.toUpperCase(),Number(n)]);
  const unique = normalized.filter(([sku,n],i) =>
    normalized.findIndex(([k,qty])=>k===sku && n===qty) === i);
  const rows = clean ? unique : inventory;
  return (
    <div className="demo-scene demo-clean">
      <span className="demo-brand">STOCKROOM / {es ? "INVENTARIO" : "INVENTORY"}</span>
      <table>
        <thead><tr><th>SKU</th><th>{es ? "Unidades" : "Units"}</th><th>{es ? "Estado" : "Status"}</th></tr></thead>
        <tbody>{rows.map(([sku,n],i)=>{
          const conflict = clean && unique.some(([k,q])=>k===sku && n!==q);
          return <tr key={i}><td>{sku}</td><td>{n}</td><td><span className={conflict ? "check-count" : ""}>
            {!clean ? "—" : conflict ? (es ? "Revisar" : "Review") : "OK"}
          </span></td></tr>;
        })}</tbody>
      </table>
      <div className="clean-bar">
        <span role="status">{clean ?
          (es ? "1 duplicado eliminado. Verifica las dos cantidades de CL-12." : "1 duplicate removed. Check both CL-12 counts.") :
          (es ? "5 filas originales" : "5 source rows")}</span>
        <button type="button" onClick={()=>setClean(!clean)}>
          {clean ? (es ? "Restaurar" : "Reset") : (es ? "Limpiar" : "Clean up")}
        </button>
      </div>
    </div>
  );
}

const examples = [
  { id: "page", scene: Charter, en: "Website", es: "Sitio web" },
  { id: "estimate", scene: PrintQuote, en: "Quote", es: "Cotizador" },
  { id: "dashboard", scene: Dashboard, en: "Sales", es: "Ventas" },
  { id: "clean", scene: Cleanup, en: "Cleanup", es: "Limpieza" },
];

export default function ServiceExamples({ onView }) {
  const { language } = useLanguage();
  const es = language === "es";
  const [sample, setSample] = usePageChoice("sample");
  const active = examples.find(e => e.id === sample) || examples[0];
  const product = services.find(s => s.id === active.id);
  const Scene = active.scene;
  return (
    <div className="service-examples">
      <div className="example-nav" role="group" aria-label={es ? "Ejemplos interactivos" : "Interactive examples"}>
        {examples.map(e =>
          <button key={e.id} type="button" aria-pressed={e.id===active.id}
            onClick={() => setSample(e.id)}>
            {e[language]}
          </button>)}
      </div>
      <Scene es={es} />
      <div className="demo-caption">
        <span>{es ? "Ejemplo interactivo" : "Interactive sample"}</span>
        <button type="button" onClick={()=>onView(product.id)}>
          {product[language].title} · ${product.price}+ ↓
        </button>
      </div>
    </div>
  );
}
