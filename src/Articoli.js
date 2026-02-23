// ── VOGLER ARC COMPONENT
function VoglerArc() {
  const e = React.createElement;
  const stages = [
    { n:'Mondo ordinario',    pct:0,   desc:'Il protagonista nel suo mondo familiare' },
    { n:'Chiamata avventura', pct:13,  desc:'Un evento spezza l\'equilibrio' },
    { n:'Rifiuto',            pct:21,  desc:'Resistenza al cambiamento' },
    { n:'Mentore',            pct:29,  desc:'Aiuto, strumenti, coraggio' },
    { n:'Varco soglia',       pct:37,  desc:'Impegno nel viaggio' },
    { n:'Test/Alleati',       pct:47,  desc:'Prove nel mondo speciale' },
    { n:'Caverna più profonda',pct:58, desc:'Avvicinarsi al pericolo massimo' },
    { n:'Prova suprema',      pct:67,  desc:'Morte e rinascita' },
    { n:'Ricompensa',         pct:75,  desc:'Acquisizione del tesoro' },
    { n:'Via del ritorno',    pct:83,  desc:'Ritorno con conseguenze' },
    { n:'Resurrezione',       pct:92,  desc:'Ultima prova — trasformazione' },
    { n:'Ritorno con elisir', pct:100, desc:'Il dono al mondo' },
  ];

  const [active, setActive] = React.useState(null);

  // Build an SVG arc
  const W = 700, H = 120, PAD = 40;
  const pts = stages.map(s => ({
    ...s,
    x: PAD + (s.pct/100) * (W - PAD*2),
    y: s.pct < 50
      ? H - 20 - (s.pct/50) * (H - 50)
      : H - 20 - ((100-s.pct)/50) * (H - 50),
  }));

  const path = pts.map((p,i) => `${i===0?'M':'L'}${p.x},${p.y}`).join(' ');

  return e('div', { style:{ background:T.ink, borderRadius:4, padding:'20px 24px 16px', marginBottom:28 }},
    e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.14em', textTransform:'uppercase', color:T.greenL, marginBottom:4 }}, 'Il viaggio dell\'eroe — Christopher Vogler'),
    e('div', { style:{ fontSize:12, color:'#888', fontFamily:BODY, marginBottom:16, lineHeight:1.5 }},
      'Passa sopra ogni tappa per il dettaglio. Usalo come mappa per qualsiasi storia tu stia raccontando.'
    ),
    e('div', { style:{ overflowX:'auto' }},
      e('svg', { viewBox:`0 0 ${W} ${H+20}`, style:{ width:'100%', minWidth:440, display:'block' }, preserveAspectRatio:'xMidYMid meet' },
        // gradient fill under curve
        e('defs', {},
          e('linearGradient', { id:'arcgrad', x1:'0%', y1:'0%', x2:'100%', y2:'0%' },
            e('stop', { offset:'0%',   stopColor:T.green,  stopOpacity:'0.3' }),
            e('stop', { offset:'50%',  stopColor:T.redM,   stopOpacity:'0.4' }),
            e('stop', { offset:'100%', stopColor:T.green,  stopOpacity:'0.3' }),
          )
        ),
        e('path', { d:`${path} L${pts[pts.length-1].x},${H} L${pts[0].x},${H} Z`, fill:'url(#arcgrad)', stroke:'none' }),
        e('path', { d:path, fill:'none', stroke:T.greenL, strokeWidth:2 }),
        // dots
        ...pts.map((p,i) =>
          e('g', { key:i, style:{ cursor:'pointer' },
            onMouseEnter:()=>setActive(i), onMouseLeave:()=>setActive(null) },
            e('circle', { cx:p.x, cy:p.y, r:5,
              fill:active===i?T.redM:T.green, stroke:T.paper, strokeWidth:2 }),
            active===i && e('g', {},
              e('rect', { x:Math.min(p.x-70, W-160), y:Math.max(p.y-52,4), width:150, height:44, rx:3, fill:T.ink, stroke:T.greyL, strokeWidth:1 }),
              e('text', { x:Math.min(p.x-70,W-160)+8, y:Math.max(p.y-52,4)+16, fontFamily:DISPLAY, fontWeight:700, fontSize:10, fill:'#fff', letterSpacing:'0.06em', textTransform:'uppercase' }, p.n),
              e('text', { x:Math.min(p.x-70,W-160)+8, y:Math.max(p.y-52,4)+30, fontFamily:BODY, fontSize:9, fill:'#aaa' }, p.desc)
            ),
            // label below
            e('text', { x:p.x, y:H+16, textAnchor:'middle', fontFamily:MONO, fontSize:7, fill:'#666', letterSpacing:'0.04em' },
              p.n.split(' ')[0]
            )
          )
        )
      )
    )
  );
}

// ── ARTICLE TYPES
const TYPES = {
  'Saggio': {
    color: T.green,
    desc: 'Argomentazione con tesi, antitesi, sintesi.',
    questions: [
      'Qual è la tesi — un\'affermazione che possa essere falsificata? Formulala in una sola frase precisa.',
      'Qual è l\'obiezione più intelligente alla tua tesi? Descrivi la posizione avversaria al suo meglio, non al suo peggio.',
      'Che cosa ti ha fatto cambiare idea (o potrebbe farlo) rispetto a questo argomento? Dove sono le tue zone cieche?',
      'Che cosa vedono i tuoi riferimenti teorici che la saggistica popolare non vede? Qual è il contributo specifico della teoria?',
      'Se dovessi tagliare tutto tranne una sola idea da portare a casa, quale sarebbe? Questo è il tuo centro di gravità.',
      'In che modo la tua conclusione cambia qualcosa — nel pensiero del lettore, nella pratica, nel campo disciplinare?',
    ],
    sections: ['Tesi & inquadramento','Contesto teorico','Sviluppo argomentativo','Antitesi & confutazione','Sintesi & conclusioni'],
  },
  'Scrittura Creativa': {
    color: '#7A3A6B',
    desc: 'Prosa, racconto, frammento.',
    questions: [
      'Qual è l\'immagine sensoriale precisa da cui tutto nasce? Non un tema astratto — un oggetto, una luce, un suono concreto.',
      'Chi è il corpo che abita la storia? Che cosa vuole e che cosa teme, anche inconsapevolmente?',
      'Dove è la tensione irrisolvibile — non il conflitto da risolvere, ma la contraddizione da abitare?',
      'Qual è la temperatura emotiva della voce narrante? Distaccata? Ferita? Ironica? Come si sente il lettore dopo 3 righe?',
      'Cosa non dici esplicitamente ma vuoi che il lettore senta? Dove lavora il silenzio?',
    ],
    sections: ['Incipit & immagine-nucleo','Sviluppo e movimento','Punto di svolta','Chiusura o apertura'],
  },
  'Rivista': {
    color: T.red,
    desc: 'Feature, reportage, profilo.',
    questions: [
      'Qual è l\'angolo che nessun altro ha preso su questo soggetto? Perché adesso, perché tu, perché questo?',
      'Hai una scena di apertura — un momento concreto, un luogo fisico, un personaggio in azione? Il lettore deve atterrare da qualche parte.',
      'Qual è la tensione strutturale del pezzo — il "but" che tieni nascosto fino al momento giusto?',
      'Chi è la fonte più scomoda, quella che complica la tua lettura? Come la usi per guadagnare credibilità?',
      'Che cosa vuole fare il lettore subito dopo aver finito di leggere? Questa è la misura del tuo pezzo.',
    ],
    sections: ['Hook & apertura in scena','Background & contesto','Il cuore narrativo','Voci & frizioni','Chiusura a effetto'],
  },
  'Art. Filosofico': {
    color: '#4A3A7A',
    desc: 'Analisi concettuale rigorosa.',
    questions: [
      'Qual è la domanda filosofica formulata con la massima precisione possibile? Quali termini stai usando in senso tecnico?',
      'Perché questo problema è filosoficamente interessante adesso — e non solo storicamente rilevante?',
      'Dove si trova lo snodo nascosto dell\'argomento tradizionale su questo tema — il presupposto non dichiarato che puoi contestare?',
      'Qual è il contro-esempio più potente alla tua posizione? Come lo tratti senza deflettere?',
      'Come cambia il panorama concettuale se la tua analisi è corretta? Quali altre domande si aprono?',
      'Dove ti fermi consapevolmente — cosa esula dalla tua analisi e perché la delimitazione è onesta?',
    ],
    sections: ['Formulazione del problema','Status quaestionis','Analisi e tesi','Obiezioni & risposte','Conclusioni'],
  },
  'Recensione Film': {
    color: '#7A4A1A',
    desc: 'Critica cinematografica.',
    questions: [
      'Qual è la domanda che il film pone — non il tema, ma la domanda irrisolta che ti lascia addosso?',
      'Com\'è usato il tempo nel montaggio? Dove accelera, dove rallenta, dove si ferma — e cosa significa?',
      'Identifica un\'inquadratura o una sequenza che contiene il film in miniatura. Perché è quella?',
      'Cosa fa il film che nessun altro film ha fatto nello stesso modo? Qual è la sua firma stilistica irriducibile?',
      'Con quali film, registi o tradizioni entra in dialogo — consapevolmente o no? Cosa eredita e cosa rifiuta?',
      'Se dovessi difendere il film di fronte a un critico ostile, qual è l\'argomento più forte che potresti usare?',
    ],
    sections: ['Prima impressione & domanda centrale','Analisi visiva e di montaggio','Sceneggiatura e struttura','Lettura critica e dialogo','Giudizio'],
  },
};

function Articoli() {
  const [articles, setArticles] = React.useState([]);
  const [editing,  setEditing]  = React.useState(null);
  const [type,     setType]     = React.useState('Saggio');
  const fileRef = React.useRef();
  const e = React.createElement;

  const guide = TYPES[type];

  const newDraft = () => setEditing({ id:null, type, title:'', photo:null, answers:{}, body:'', date:new Date().toLocaleDateString('it-IT') });
  const openEdit = a => { setType(a.type); setEditing({...a}); };
  const handlePhoto = ev => {
    const f=ev.target.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=e2=>setEditing(d=>({...d,photo:e2.target.result}));
    r.readAsDataURL(f);
  };
  const save = () => {
    if(!editing.title.trim()) return;
    const a={...editing,type,id:editing.id||Date.now()};
    setArticles(prev=>editing.id?prev.map(x=>x.id===a.id?a:x):[a,...prev]);
    setEditing(null);
  };

  // ── LIST VIEW
  if(!editing) return e('div', {},
    e(PageTitle, { title:'Articoli & Scrittura', sub:'Ogni tipo di testo ha le sue domande.' }),
    e(VoglerArc),
    e('div', { style:{ marginBottom:24 }}, e(Btn, { onClick:newDraft, variant:'green' }, '+ Nuovo articolo')),
    articles.length===0
      ? e(EmptyState, { title:'Nessun articolo', sub:'Inizia a scrivere — le domande ti guidano', action:e(Btn,{onClick:newDraft,variant:'green'},'+ Scrivi') })
      : e('div', { style:{ display:'flex', flexDirection:'column', gap:12 }},
          ...articles.map(a => {
            const g=TYPES[a.type];
            return e('div', { key:a.id, onClick:()=>openEdit(a), style:{
              border:`1.5px solid ${T.border}`, borderRadius:4, overflow:'hidden',
              background:T.white, cursor:'pointer', transition:'all .15s',
            },
              onMouseEnter:ev=>{ ev.currentTarget.style.borderColor=T.greyL; ev.currentTarget.style.boxShadow='0 6px 20px rgba(0,0,0,0.07)'; },
              onMouseLeave:ev=>{ ev.currentTarget.style.borderColor=T.border; ev.currentTarget.style.boxShadow='none'; },
            },
              a.photo
                ? e('div', { style:{ height:140, background:`url(${a.photo}) center/cover`, position:'relative' }},
                    e('div', { style:{ position:'absolute', inset:0, background:'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.7))' }}),
                    e('div', { style:{ position:'absolute', bottom:14, left:16, right:16, color:'#fff', fontFamily:DISPLAY, fontWeight:800, fontSize:18, textTransform:'uppercase', letterSpacing:'0.04em' }}, a.title)
                  )
                : e('div', { style:{ height:5, background:g.color }}),
              e('div', { style:{ padding:'14px 18px', display:'flex', gap:12, alignItems:'center' }},
                e('div', { style:{ background:g.color+'18', color:g.color, border:`1px solid ${g.color}30`, borderRadius:2, padding:'4px 10px', fontFamily:MONO, fontSize:10, letterSpacing:'0.1em', flexShrink:0 }}, a.type.toUpperCase()),
                e('div', { style:{ flex:1 }},
                  !a.photo && e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:17, textTransform:'uppercase', letterSpacing:'0.03em', marginBottom:4 }}, a.title),
                  e('div', { style:{ fontSize:12, color:T.grey }}, a.body?.slice(0,100)+(a.body?.length>100?'…':'') || g.desc)
                ),
                e('div', { style:{ fontSize:11, color:T.grey, fontFamily:MONO, flexShrink:0 }}, a.date),
                e('button', { onClick:ev=>{ ev.stopPropagation(); setArticles(prev=>prev.filter(x=>x.id!==a.id)); },
                  style:{ background:'none', border:'none', cursor:'pointer', color:T.grey, fontSize:18, flexShrink:0, marginLeft:8 }}, '×')
              )
            );
          })
        )
  );

  // ── EDITOR VIEW
  return e('div', {},
    e('div', { style:{ display:'flex', gap:10, alignItems:'center', marginBottom:24, flexWrap:'wrap' }},
      e(Btn, { variant:'outline', small:true, onClick:()=>setEditing(null) }, '← Torna'),
      e('div', { style:{ fontFamily:MONO, fontSize:10, color:T.grey, letterSpacing:'0.12em', textTransform:'uppercase' }}, editing.id?'Modifica':'Nuovo articolo')
    ),

    // Type picker
    e('div', { style:{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:28, paddingBottom:20, borderBottom:`2px solid ${T.border}` }},
      ...Object.entries(TYPES).map(([t,info]) =>
        e('button', { key:t, onClick:()=>setType(t), style:{
          border:`2px solid ${type===t?info.color:T.border}`,
          background: type===t ? info.color+'14' : 'transparent',
          color: type===t ? info.color : T.grey,
          borderRadius:3, padding:'7px 16px',
          fontFamily:DISPLAY, fontWeight:700, textTransform:'uppercase',
          letterSpacing:'0.06em', fontSize:12,
          cursor:'pointer', transition:'all .14s',
        }}, t)
      )
    ),

    // Hero image / title area
    e('div', { style:{ position:'relative', marginBottom:28 }},
      editing.photo
        ? e('div', { style:{ position:'relative', borderRadius:4, overflow:'hidden', height:280 }},
            e('img', { src:editing.photo, alt:'', style:{ width:'100%', height:'100%', objectFit:'cover' }}),
            e('div', { style:{ position:'absolute', inset:0, background:'linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.72))' }}),
            e('input', { value:editing.title, onChange:ev=>setEditing(d=>({...d,title:ev.target.value})),
              placeholder:'TITOLO...',
              style:{
                position:'absolute', bottom:20, left:20, right:20,
                background:'transparent', border:'none', borderBottom:'2px solid rgba(255,255,255,0.4)',
                color:'#fff', fontFamily:DISPLAY, fontWeight:800, textTransform:'uppercase',
                letterSpacing:'0.04em', fontSize:'clamp(20px,4vw,32px)', outline:'none',
              }
            }),
            e('button', { onClick:()=>setEditing(d=>({...d,photo:null})), style:{ position:'absolute', top:12, right:12, background:'rgba(0,0,0,0.5)', color:'#fff', border:'none', borderRadius:'50%', width:28, height:28, cursor:'pointer', fontSize:14 }}, '×')
          )
        : e('div', { style:{ marginBottom:16 }},
            e(InputF, { label:'Titolo', value:editing.title, onChange:ev=>setEditing(d=>({...d,title:ev.target.value})), placeholder:'TITOLO DELL\'ARTICOLO...' })
          ),
      e('div', { style:{ marginTop:10 }},
        e(Btn, { variant:'outline', small:true, onClick:()=>fileRef.current.click() }, editing.photo?'Cambia immagine':'+ Immagine di copertina'),
        e('input', { ref:fileRef, type:'file', accept:'image/*', onChange:handlePhoto, style:{ display:'none' }})
      )
    ),

    // Vogler mini reminder
    e('div', { style:{ background:T.paper, border:`1.5px solid ${T.border}`, borderRadius:3, padding:'10px 16px', marginBottom:28, borderLeft:`4px solid ${guide.color}` }},
      e('div', { style:{ fontFamily:MONO, fontSize:9, letterSpacing:'0.14em', textTransform:'uppercase', color:guide.color, marginBottom:3 }}, 'Promemoria arco narrativo'),
      e('div', { style:{ fontSize:12, color:T.grey, fontFamily:BODY, lineHeight:1.5 }}, 'Ogni storia — anche un\'analisi — ha un inizio (il mondo ordinario / il problema), un centro (la prova suprema / l\'argomento centrale), una risoluzione. Dove si trova il tuo testo nell\'arco?')
    ),

    // Questions
    e('div', { style:{ background:T.ink, borderRadius:4, padding:'22px 26px', marginBottom:28, borderLeft:`5px solid ${guide.color}` }},
      e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.14em', textTransform:'uppercase', color:guide.color, marginBottom:4 }}, 'Domande di struttura'),
      e('div', { style:{ fontSize:12, color:'#888', fontFamily:BODY, lineHeight:1.6, marginBottom:22 }}, 'Rispondi per te, non per il testo. Sono leve per sbloccare il pensiero.'),
      e('div', { style:{ display:'flex', flexDirection:'column', gap:18 }},
        ...guide.questions.map((q,i) =>
          e('div', { key:i },
            e('div', { style:{ display:'flex', gap:10, marginBottom:6, alignItems:'baseline' }},
              e('span', { style:{ fontFamily:MONO, fontSize:11, color:guide.color, flexShrink:0 }}, `${String(i+1).padStart(2,'0')}`),
              e('span', { style:{ fontFamily:BODY, fontSize:14, color:'#eee', lineHeight:1.5 }}, q)
            ),
            e('textarea', { value:editing.answers[i]||'', rows:2,
              onChange:ev=>setEditing(d=>({...d,answers:{...d.answers,[i]:ev.target.value}})),
              placeholder:'...',
              style:{
                background:'rgba(255,255,255,0.06)', border:`1px solid rgba(255,255,255,0.1)`,
                borderRadius:3, padding:'10px 13px', color:'#eee',
                fontFamily:BODY, fontSize:13, lineHeight:1.65, outline:'none',
                width:'100%', resize:'vertical',
              }
            })
          )
        )
      )
    ),

    // FREE WRITING — like notes, no boxes
    e('div', { style:{ marginBottom:32 }},
      e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:22, textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:6, color:T.ink }}, 'Scrivi'),
      e('div', { style:{ fontSize:12, color:T.grey, fontFamily:BODY, marginBottom:16, lineHeight:1.5 }},
        `Sezioni suggerite: ${guide.sections.join(' · ')}`
      ),
      e('textarea', { value:editing.body||'', rows:24,
        onChange:ev=>setEditing(d=>({...d,body:ev.target.value})),
        placeholder:'Inizia a scrivere...\n\nNon ci sono riquadri. Scrivi come sulle note — in modo fluido. Puoi usare le sezioni suggerite come titoli di paragrafo o ignorarle del tutto.',
        style:{
          background:T.white, border:'none', borderBottom:`2px solid ${T.border}`,
          borderRadius:0, padding:'20px 0', fontFamily:BODY,
          fontSize:16, color:T.ink, outline:'none',
          width:'100%', resize:'vertical', lineHeight:1.9,
          boxShadow:'none',
        }
      })
    ),

    e('div', { style:{ display:'flex', gap:12, paddingTop:20, borderTop:`1.5px solid ${T.border}` }},
      e(Btn, { variant:'outline', onClick:()=>setEditing(null) }, 'Annulla'),
      e(Btn, { variant:'green', onClick:save }, 'Salva articolo')
    )
  );
}
