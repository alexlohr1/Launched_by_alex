import { useLanguage } from "../LanguageContext";

const words = {
  en: {
    discover: ["THE IDEA", "AUDIENCE", "GOALS", "INSIGHT"],
    direction: ["STRATEGY", "PAGES", "CONTENT", "IDENTITY"],
    design: ["BRAND SYSTEM", "TYPOGRAPHY", "COLOR", "UI ELEMENTS"],
    build: ["COMPONENTS", "RESPONSIVE", "INTERACTIONS"],
    test: ["MOBILE", "PERFORMANCE", "ACCESSIBILITY", "POLISH"],
    launch: ["ALL SYSTEMS GO", "READY TO LAUNCH"],
  },
  es: {
    discover: ["LA IDEA", "PÚBLICO", "OBJETIVOS", "IDEAS CLAVE"],
    direction: ["ESTRATEGIA", "PÁGINAS", "CONTENIDO", "IDENTIDAD"],
    design: ["SISTEMA VISUAL", "TIPOGRAFÍA", "COLOR", "ELEMENTOS UI"],
    build: ["COMPONENTES", "ADAPTABLE", "INTERACCIONES"],
    test: ["MÓVIL", "RENDIMIENTO", "ACCESIBILIDAD", "DETALLES"],
    launch: ["TODO LISTO", "LISTO PARA LANZAR"],
  },
};

export default function ProcessStageVisual({ index }) {
  const { language } = useLanguage();
  const w = words[language] || words.en;
  return (
    <div className={`process-graphic process-graphic--${index}`} aria-hidden="true">
      <span className="process-graphic__coordinate">LBA / 0{index + 1}</span>
      {index === 0 && (
        <div className="process-discover">
          <div className="process-discover__rings">
            <i /><i /><i />
            <span className="process-discover__core">✳</span>
            {w.discover.map((item, i) => (
              <span key={item} className={`process-discover__point point-${i}`}>
                <b /><span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      )}
      {index === 1 && (
        <div className="process-direction">
          <div className="process-direction__root"><span>✳</span>{w.direction[0]}</div>
          <div className="process-direction__stem" />
          <div className="process-direction__branches">{w.direction.slice(1).map((item, i) => <div className="process-direction__branch" key={item}><span className="process-direction__branch-index">0{i + 1}</span><strong>{item}</strong><span className="process-direction__branch-dot" /></div>)}</div>
        </div>
      )}
      {index === 2 && (
        <div className="process-design">
          <div className="process-design__card"><div className="process-design__card-header"><span>{w.design[0]}</span><span>✳</span></div><div className="process-design__type">Aa<span>Ag</span></div><div className="process-design__rules"><span /><span /><span /></div><div className="process-design__swatches"><i /><i /><i /><i /></div></div>
          <span className="process-design__tag tag-left">{w.design[1]}</span><span className="process-design__tag tag-right">{w.design[3]}</span>
        </div>
      )}
      {index === 3 && (
        <div className="process-build">
          <div className="process-build__editor"><div className="process-build__top"><i/><i/><i/><span>{w.build[0]}</span></div><div className="process-build__code"><div><small>01</small><span className="process-build__code-purple">const</span> project = <b>"launch"</b>;</div><div><small>02</small><span className="process-build__code-purple">function</span> create() {'{'}</div><div><small>03</small>&nbsp; <b>return</b> &lt;Experience /&gt;;</div><div><small>04</small>{'}'}</div><div><small>05</small><span className="process-build__code-comment">// {w.build[1]} ✓</span></div></div></div>
          <div className="process-build__preview"><div className="process-build__preview-nav"><i/><i/><i/></div><div className="process-build__preview-hero"><b/><i/><i/></div><div className="process-build__preview-bottom"><span/><span/><span/></div></div>
        </div>
      )}
      {index === 4 && (
        <div className="process-test"><div className="process-test__headline"><span>QA / 05</span><strong>100<span>%</span></strong></div><div className="process-test__items">{w.test.map((item) => <div key={item}><span>{item}</span><span className="process-test__pass">✓</span></div>)}</div><div className="process-test__bottom"><span /><span /></div></div>
      )}
      {index === 5 && (
        <div className="process-launch"><div className="process-launch__orbit"/><div className="process-launch__planet"/><div className="process-launch__orbiter"><div className="process-launch__rocket"><svg viewBox="0 0 60 90"><path d="M30 6C17 18 14 42 16 60h28C46 42 43 18 30 6Z" fill="#f4eae4"/><path d="M30 6c-7 7-11 18-13 28h26C41 24 37 13 30 6Z" fill="#ff6a28"/><circle cx="30" cy="39" r="8" fill="#191a21" stroke="#ff8049" strokeWidth="3"/><path d="m16 48-9 18 10-4m27-14 9 18-10-4" fill="#ff6a28"/><path d="M23 63h14L30 85Z" fill="#ffb268"/></svg></div></div><span className="process-launch__signal">● {w.launch[0]}</span><span className="process-launch__caption">{w.launch[1]}</span></div>
      )}
    </div>
  );
}
