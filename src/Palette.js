function Palette() {
  const [hex,    setHex]    = React.useState('#4A5E35');
  const [rawHex, setRawHex] = React.useState('#4A5E35');
  const [mood,   setMood]   = React.useState('originale');
  const [saved,  setSaved]  = React.useState([]);
  const [palName,setPalName]= React.useState('');
  const [expanded,setExpanded] = React.useState(null);
  const [toast,  setToast]  = React.useState(null);
  const e = React.createElement;

  function hexToHsl(h) {
    let r=parseInt(h.slice(1,3),16)/255, g=parseInt(h.slice(3,5),16)/255, b=parseInt(h.slice(5,7),16)/255;
    const max=Math.max(r,g,b), min=Math.min(r,g,b);
    let hl,s,l=(max+min)/2;
    if(max===min){hl=s=0;}
    else{
      const d=max-min; s=l>0.5?d/(2-max-min):d/(max+min);
      switch(max){case r:hl=((g-b)/d+(g<b?6:0))/6;break;case g:hl=((b-r)/d+2)/6;break;case b:hl=((r-g)/d+4)/6;break;}
    }
    return [Math.round(hl*360),Math.round(s*100),Math.round(l*100)];
  }
  function hslToHex(h,s,l){
    s/=100;l/=100;const a=s*Math.min(l,1-l);
    const f=n=>{const k=(n+h/30)%12;const c=l-a*Math.max(Math.min(k-3,9-k,1),-1);return Math.round(255*c).toString(16).padStart(2,'0');};
    return `#${f(0)}${f(8)}${f(4)}`;
  }
  function applyMood(h,s,l,mood){
    switch(mood){
      case 'pastello': return hslToHex(h,Math.min(s,42),Math.max(l,76));
      case 'saturo':   return hslToHex(h,Math.min(s+22,95),Math.max(Math.min(l,52),32));
      case 'scuro':    return hslToHex(h,Math.min(s+12,80),Math.min(l,28));
      case 'neutro':   return hslToHex(h,Math.min(s,18),l);
      default:         return hslToHex(h,s,l);
    }
  }
  function contrast(hex){
    const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
    return (r*299+g*587+b*114)/1000>140?'#1C1C1A':'#FFFFFF';
  }
  function isValid(h){ return /^#[0-9a-fA-F]{6}$/.test(h); }

  function genHarmonies(base, mood){
    const [h,s,l]=hexToHsl(base);
    const mk=(hue,ds=0,dl=0)=>applyMood((hue+360)%360,Math.max(10,Math.min(100,s+ds)),Math.max(10,Math.min(92,l+dl)),mood);
    return {
      'Complementare':        [mk(h),mk(h,0,+14),mk((h+180)%360),mk((h+180)%360,0,+14)],
      'Triadica':             [mk(h),mk((h+120)%360),mk((h+240)%360),mk(h,0,+20)],
      'Analoga':              [mk(h),mk((h+30)%360),mk((h+330)%360),mk(h,0,+18)],
      'Split-complementare':  [mk(h),mk((h+150)%360),mk((h+210)%360),mk(h,0,+22)],
      'Tetradic':             [mk(h),mk((h+90)%360),mk((h+180)%360),mk((h+270)%360)],
      'Monocromatica':        [mk(h,0,-22),mk(h,0,-8),mk(h,0,+10),mk(h,0,+26)],
      'Accentuata':           [mk(h,0,+28),mk(h,0,+12),mk(h),mk((h+180)%360,-18)],
    };
  }

  const harmonies = isValid(hex) ? genHarmonies(hex, mood) : null;

  const copyHex = c => {
    navigator.clipboard?.writeText(c);
    setToast(c); setTimeout(()=>setToast(null),1400);
  };

  const MOODS = [
    {v:'originale',l:'Originale'},{v:'pastello',l:'Pastello'},
    {v:'saturo',l:'Saturo'},{v:'scuro',l:'Scuro'},{v:'neutro',l:'Neutro'},
  ];

  return e('div', {},
    e(PageTitle, { title:'Palette Studio', sub:'Inserisci un hex — genera 7 armonie. Scegli il mood.' }),

    // Input row
    e(Card, { hover:false, style:{ marginBottom:28, padding:'20px 24px' }},
      e('div', { style:{ display:'grid', gridTemplateColumns:'auto 1fr auto', gap:20, alignItems:'end', flexWrap:'wrap' }},
        // color input
        e('div', {},
          e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, marginBottom:6 }}, 'Colore hex'),
          e('div', { style:{ display:'flex', gap:8, alignItems:'center' }},
            e('input', { type:'color', value:isValid(rawHex)?rawHex:'#4A5E35',
              onChange:ev=>{ setRawHex(ev.target.value); setHex(ev.target.value); },
              style:{ width:44, height:42, border:`2px solid ${T.border}`, borderRadius:3, cursor:'pointer', padding:2, background:'white' }
            }),
            e('input', { value:rawHex, onChange:ev=>{ setRawHex(ev.target.value); if(isValid(ev.target.value)) setHex(ev.target.value); },
              placeholder:'#000000',
              style:{
                background:isValid(rawHex)?rawHex:T.white,
                color:isValid(rawHex)?contrast(rawHex):T.ink,
                border:`2px solid ${T.border}`, borderRadius:3,
                padding:'10px 13px', fontFamily:MONO, fontSize:14,
                outline:'none', width:130,
              }
            })
          )
        ),
        // mood
        e('div', {},
          e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, marginBottom:6 }}, 'Mood'),
          e('div', { style:{ display:'flex', gap:6, flexWrap:'wrap' }},
            ...MOODS.map(m => e('button', { key:m.v, onClick:()=>setMood(m.v), style:{
              fontFamily:DISPLAY, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em',
              fontSize:11, padding:'7px 14px', borderRadius:3, cursor:'pointer', transition:'all .14s',
              background:mood===m.v?T.green:'transparent',
              color:mood===m.v?'#fff':T.grey,
              border:`2px solid ${mood===m.v?T.green:T.border}`,
            }}, m.l))
          )
        ),
        // name
        e(InputF, { label:'Nome palette (opz.)', value:palName, onChange:ev=>setPalName(ev.target.value), placeholder:'Es. Vineria autunno' })
      )
    ),

    // Toast
    toast && e('div', { style:{ position:'fixed', bottom:24, left:'50%', transform:'translateX(-50%)', background:T.ink, color:'#fff', padding:'8px 20px', borderRadius:100, fontFamily:MONO, fontSize:12, zIndex:999 }}, `Copiato: ${toast}`),

    // Harmonies grid
    harmonies && e('div', { style:{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(310px,1fr))', gap:16, marginBottom:40 }},
      ...Object.entries(harmonies).map(([name, colors]) =>
        e('div', { key:name, style:{ border:`1.5px solid ${T.border}`, borderRadius:4, overflow:'hidden', background:T.white, transition:'all .15s', cursor:'default' },
          onMouseEnter:ev=>{ ev.currentTarget.style.borderColor=T.greyL; ev.currentTarget.style.boxShadow='0 6px 20px rgba(0,0,0,0.07)'; },
          onMouseLeave:ev=>{ ev.currentTarget.style.borderColor=T.border; ev.currentTarget.style.boxShadow='none'; },
        },
          // strip
          e('div', { style:{ display:'flex', height:68 }},
            ...colors.map((c,i) =>
              e('div', { key:i, onClick:()=>copyHex(c), style:{ flex:1, background:c, display:'flex', alignItems:'flex-end', justifyContent:'center', paddingBottom:4, cursor:'pointer', transition:'flex .18s' },
                onMouseEnter:ev=>ev.currentTarget.style.flex='1.6',
                onMouseLeave:ev=>ev.currentTarget.style.flex='1',
              },
                e('span', { style:{ fontFamily:MONO, fontSize:8, color:contrast(c), opacity:0.8 }}, c)
              )
            )
          ),
          e('div', { style:{ padding:'13px 16px', display:'flex', justifyContent:'space-between', alignItems:'center' }},
            e('div', {},
              e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:15, textTransform:'uppercase', letterSpacing:'0.04em' }}, name),
              e('div', { style:{ fontSize:11, color:T.grey, fontFamily:MONO, marginTop:2 }}, `${mood} · ${colors.length} colori`)
            ),
            e(Btn, { small:true, variant:'green', onClick:()=>{ setSaved(s=>[...s,{ id:Date.now(), name:palName||`${name} — ${hex}`, harmony:name, mood, base:hex, colors }]); setPalName(''); }}, 'Salva')
          )
        )
      )
    ),

    !harmonies && e(EmptyState, { title:'Inserisci un hex valido', sub:'Es: #4A5E35 — poi scegli il mood e vedi le armonie' }),

    // Saved
    saved.length>0 && e('div', {},
      e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:24, textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:20, paddingTop:16, borderTop:`2px solid ${T.border}` }}, 'Palette salvate'),
      e('div', { style:{ display:'flex', flexDirection:'column', gap:12 }},
        ...saved.map(p =>
          e('div', { key:p.id, style:{ border:`1.5px solid ${T.border}`, borderRadius:4, overflow:'hidden', background:T.white }},
            e('div', { onClick:()=>setExpanded(expanded===p.id?null:p.id), style:{ cursor:'pointer' }},
              e('div', { style:{ display:'flex', height:48 }},
                ...p.colors.map((c,i) => e('div', { key:i, style:{ flex:1, background:c } }))
              ),
              e('div', { style:{ padding:'11px 16px', display:'flex', alignItems:'center', gap:10 }},
                e('div', { style:{ flex:1 }},
                  e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:15, textTransform:'uppercase', letterSpacing:'0.04em' }}, p.name),
                  e('div', { style:{ fontSize:10, color:T.grey, fontFamily:MONO }}, `${p.harmony} · ${p.mood} · base ${p.base}`)
                ),
                e('button', { onClick:ev=>{ ev.stopPropagation(); setSaved(s=>s.filter(x=>x.id!==p.id)); }, style:{ background:'none', border:'none', cursor:'pointer', color:T.grey, fontSize:18 }}, '×'),
                e('span', { style:{ color:T.grey, fontSize:13 }}, expanded===p.id?'▲':'▼')
              )
            ),
            expanded===p.id && e('div', { style:{ padding:'0 16px 16px', display:'flex', gap:8, flexWrap:'wrap' }},
              ...p.colors.map((c,i) => e('div', { key:i, onClick:()=>copyHex(c), style:{ textAlign:'center', cursor:'pointer' }},
                e('div', { style:{ width:52, height:52, background:c, borderRadius:3, border:`1.5px solid ${T.border}` }}),
                e('div', { style:{ fontFamily:MONO, fontSize:9, color:T.grey, marginTop:4 }}, c)
              ))
            )
          )
        )
      )
    )
  );
}
