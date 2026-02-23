function Social() {
  const today = new Date();
  const [month, setMonth] = React.useState(today.getMonth());
  const [year,  setYear]  = React.useState(today.getFullYear());
  const [view,  setView]  = React.useState('mese');
  const [posts, setPosts] = React.useState([]);
  const [modal, setModal] = React.useState(null);
  const [form,  setForm]  = React.useState({ caption: '', status: 'idea', date: '', tags: [] });
  const [editId, setEditId] = React.useState(null);

  const MONTHS = ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
  const DAYS   = ['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
  const HTAGS  = {
    'Vino':      ['#vino','#wine','#naturalwine','#winetasting','#winelover','#enoteca','#cantina','#sommelier','#vineria'],
    'Food':      ['#foodpairing','#italianfood','#gastronomy','#aperitivo','#tavola'],
    'Lifestyle': ['#slowliving','#aesthetic','#italianstyle','#ceramica','#artigianato'],
    'Promo':     ['#degustazione','#eventi','#winery','#cantinasocial'],
  };

  const firstDow = new Date(year, month, 1).getDay();
  const offset   = firstDow === 0 ? 6 : firstDow - 1;
  const daysInM  = new Date(year, month + 1, 0).getDate();
  const prevD    = new Date(year, month, 0).getDate();
  const cells    = [];
  for (let i = offset - 1; i >= 0; i--) cells.push({ day: prevD - i, cur: false });
  for (let i = 1; i <= daysInM; i++)    cells.push({ day: i, cur: true });
  while (cells.length % 7 !== 0)        cells.push({ day: cells.length - offset - daysInM + 1, cur: false });

  const postsOn = d => posts.filter(p => {
    if (!p.date) return false;
    const pd = new Date(p.date);
    return pd.getFullYear() === year && pd.getMonth() === month && pd.getDate() === d;
  });

  const statusDot = { idea: T.greyL, bozza: '#D4A800', pronto: T.green, pub: T.red };
  const dateStr = d => `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;

  const openNew = (pre = '') => { setForm({ caption:'', status:'idea', date:pre, tags:[] }); setEditId(null); setModal('new'); };
  const openPost = p => setModal(p);
  const toggleTag = t => setForm(f => ({ ...f, tags: f.tags.includes(t) ? f.tags.filter(x=>x!==t) : [...f.tags,t] }));
  const save = () => {
    if (!form.caption.trim()) return;
    if (editId) setPosts(ps => ps.map(p => p.id === editId ? { ...p, ...form } : p));
    else setPosts(ps => [{ id: Date.now(), ...form }, ...ps]);
    setModal(null);
  };
  const startEdit = p => { setForm({ caption:p.caption, status:p.status, date:p.date, tags:p.tags }); setEditId(p.id); setModal('new'); };
  const del = id => { setPosts(ps => ps.filter(p => p.id !== id)); setModal(null); };
  const setStatus = (id, s) => setPosts(ps => ps.map(p => p.id === id ? {...p, status:s} : p));

  // Week
  const dow = (today.getDay()+6)%7;
  const ws  = new Date(today); ws.setDate(today.getDate()-dow);
  const weekDays = Array.from({length:7},(_,i) => { const d=new Date(ws); d.setDate(d.getDate()+i); return d; });

  const e = React.createElement;

  // ── VIEW TOGGLE
  const viewToggle = e('div', { style:{ display:'flex', gap:8, marginBottom:24, flexWrap:'wrap', alignItems:'center' }},
    e('div', { style:{ display:'flex', border:`2px solid ${T.ink}`, overflow:'hidden', borderRadius:3 }},
      ['mese','settimana','lista'].map(v =>
        e('button', { key:v, onClick:()=>setView(v), style:{
          background: view===v ? T.ink : 'transparent',
          color: view===v ? '#fff' : T.grey,
          border:'none', padding:'7px 18px',
          fontFamily:DISPLAY, fontWeight:700, fontSize:12,
          textTransform:'uppercase', letterSpacing:'0.08em',
          cursor:'pointer', transition:'all .14s',
        }}, v)
      )
    ),
    e(Btn, { onClick:()=>openNew(), variant:'green' }, '+ Nuovo post')
  );

  // ── MONTH
  const monthView = e('div', { style:{ border:`1.5px solid ${T.border}`, borderRadius:4, overflow:'hidden', background:T.white }},
    // nav
    e('div', { style:{ background:T.ink, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 20px' }},
      e('button', { onClick:()=>{ if(month===0){setMonth(11);setYear(y=>y-1);}else setMonth(m=>m-1); },
        style:{ background:'none', border:`1px solid #444`, color:'#fff', padding:'4px 14px', cursor:'pointer', borderRadius:2, fontFamily:DISPLAY, fontWeight:700, fontSize:14 }}, '‹'),
      e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:18, letterSpacing:'0.06em', textTransform:'uppercase', color:'#fff' }}, `${MONTHS[month]} ${year}`),
      e('button', { onClick:()=>{ if(month===11){setMonth(0);setYear(y=>y+1);}else setMonth(m=>m+1); },
        style:{ background:'none', border:`1px solid #444`, color:'#fff', padding:'4px 14px', cursor:'pointer', borderRadius:2, fontFamily:DISPLAY, fontWeight:700, fontSize:14 }}, '›')
    ),
    // day names
    e('div', { style:{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', background:T.paper, borderBottom:`1px solid ${T.border}` }},
      DAYS.map(d => e('div', { key:d, style:{ textAlign:'center', padding:'8px 4px', fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, fontFamily:MONO }}, d))
    ),
    // cells
    e('div', { style:{ display:'grid', gridTemplateColumns:'repeat(7,1fr)' }},
      cells.map((cell,i) => {
        const isToday = cell.cur && cell.day===today.getDate() && month===today.getMonth() && year===today.getFullYear();
        const dp = cell.cur ? postsOn(cell.day) : [];
        return e('div', {
          key:i,
          onClick:()=>cell.cur && openNew(dateStr(cell.day)),
          style:{
            minHeight:88, padding:'7px 6px',
            borderRight: (i+1)%7!==0 ? `1px solid ${T.border}` : 'none',
            borderBottom:`1px solid ${T.border}`,
            opacity: cell.cur ? 1 : 0.25,
            cursor: cell.cur ? 'pointer' : 'default',
            background: isToday ? T.redPale : 'transparent',
          },
          onMouseEnter:e2=>{ if(cell.cur) e2.currentTarget.style.background=T.greenPale; },
          onMouseLeave:e2=>{ e2.currentTarget.style.background=isToday?T.redPale:'transparent'; },
        },
          e('div', { style:{ fontFamily:MONO, fontSize:13, fontWeight:isToday?700:400, color:isToday?T.red:T.ink, marginBottom:4 }}, cell.day),
          ...dp.map(p => e('div', {
            key:p.id,
            onClick:ev=>{ ev.stopPropagation(); openPost(p); },
            style:{
              fontSize:10, padding:'2px 5px', marginBottom:2,
              background: statusDot[p.status]+'22',
              borderLeft:`2.5px solid ${statusDot[p.status]}`,
              overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
              cursor:'pointer', fontFamily:BODY, borderRadius:1,
            }
          }, p.caption.slice(0,22)+(p.caption.length>22?'…':'')))
        );
      })
    )
  );

  // ── WEEK
  const weekView = e(Card, { hover:false },
    e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:20, textTransform:'uppercase', marginBottom:20, letterSpacing:'0.04em' }}, `Settimana ${DAYS[0]}–${DAYS[6]}`),
    ...weekDays.map((d,i) => {
      const isToday = d.toDateString()===today.toDateString();
      const ds = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
      const dp = posts.filter(p=>p.date===ds);
      return e('div', { key:i, style:{ display:'flex', gap:16, paddingBottom:14, marginBottom:14, borderBottom:`1px solid ${T.border}`, alignItems:'flex-start' }},
        e('div', { style:{ width:44, textAlign:'center', flexShrink:0 }},
          e('div', { style:{ fontFamily:MONO, fontSize:10, color:T.grey, textTransform:'uppercase', letterSpacing:'0.12em' }}, DAYS[i]),
          e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:26, color:isToday?T.red:T.ink, lineHeight:1.1 }}, d.getDate())
        ),
        e('div', { style:{ flex:1, paddingTop:4 }},
          dp.length===0
            ? e('div', { style:{ color:T.greyL, fontSize:13, cursor:'pointer', fontFamily:BODY }, onClick:()=>openNew(ds) }, '+ aggiungi post')
            : dp.map(p => e('div', { key:p.id, onClick:()=>openPost(p), style:{ display:'flex', gap:10, alignItems:'center', padding:'8px 12px', background:T.paper, marginBottom:6, cursor:'pointer', borderRadius:3, border:`1px solid ${T.border}` }},
                e(StatusBadge, { status:p.status }),
                e('span', { style:{ fontSize:13, flex:1 }}, p.caption.slice(0,60)+(p.caption.length>60?'…':''))
              ))
        )
      );
    })
  );

  // ── LIST
  const listView = posts.length===0
    ? e(EmptyState, { title:'Nessun post', sub:'Crea il tuo primo contenuto Instagram', action: e(Btn,{onClick:()=>openNew(),variant:'green'},'+ Nuovo post') })
    : e('div', { style:{ display:'flex', flexDirection:'column', gap:10 }},
        [...posts].sort((a,b)=>(a.date||'').localeCompare(b.date||'')).map(p =>
          e(Card, { key:p.id, style:{ padding:'16px 20px' }},
            e('div', { style:{ display:'flex', gap:14, alignItems:'flex-start' }},
              e('div', { style:{ flex:1 }},
                e('div', { style:{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:8, alignItems:'center' }},
                  e(StatusBadge, { status:p.status }),
                  p.date && e('span', { style:{ fontSize:11, color:T.grey, fontFamily:MONO }}, p.date)
                ),
                e('div', { style:{ fontSize:14, lineHeight:1.75, color:T.ink }}, p.caption),
                p.tags.length>0 && e('div', { style:{ marginTop:8, fontSize:12, color:T.greenM, fontFamily:MONO }}, p.tags.join(' '))
              ),
              e('div', { style:{ display:'flex', gap:6, flexShrink:0 }},
                e('button', { onClick:()=>startEdit(p), style:{ width:28,height:28,border:`1px solid ${T.border}`,borderRadius:3,background:'none',cursor:'pointer',fontSize:13 }}, '✏'),
                e('button', { onClick:()=>del(p.id),   style:{ width:28,height:28,border:`1px solid ${T.border}`,borderRadius:3,background:'none',cursor:'pointer',fontSize:13 }}, '×')
              )
            )
          )
        )
      );

  // ── MODAL NEW
  const modalNew = e(Modal, { open:modal==='new', onClose:()=>setModal(null), title: editId?'Modifica post':'Nuovo post IG' },
    e('div', { style:{ display:'flex', flexDirection:'column', gap:16 }},
      e(TextareaF, { label:'Caption', value:form.caption, onChange:ev=>setForm(f=>({...f,caption:ev.target.value})), placeholder:'Scrivi la caption...', rows:5 }),
      e('div', { style:{ fontSize:11, color:T.grey, textAlign:'right', fontFamily:MONO, marginTop:-8 }}, `${form.caption.length} / 2200`),
      e('div', { style:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }},
        e(SelectF, { label:'Stato', value:form.status, onChange:ev=>setForm(f=>({...f,status:ev.target.value})),
          options:[{v:'idea',l:'Idea'},{v:'bozza',l:'Bozza'},{v:'pronto',l:'Pronto'},{v:'pub',l:'Pubblicato'}] }),
        e(InputF, { label:'Data', type:'date', value:form.date, onChange:ev=>setForm(f=>({...f,date:ev.target.value})) })
      ),
      e('div', {},
        e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, marginBottom:12 }}, 'Hashtag'),
        ...Object.entries(HTAGS).map(([group, tags]) =>
          e('div', { key:group, style:{ marginBottom:12 }},
            e('div', { style:{ fontSize:11, color:T.grey, marginBottom:6, fontFamily:MONO, letterSpacing:'0.08em' }}, group),
            e('div', { style:{ display:'flex', flexWrap:'wrap', gap:5 }},
              ...tags.map(t =>
                e('button', { key:t, onClick:()=>toggleTag(t), style:{
                  fontFamily:MONO, fontSize:11, padding:'4px 10px', borderRadius:2, cursor:'pointer', transition:'all .12s',
                  background: form.tags.includes(t)?T.green:'transparent',
                  color: form.tags.includes(t)?'#fff':T.grey,
                  border:`1px solid ${form.tags.includes(t)?T.green:T.border}`,
                }}, t)
              )
            )
          )
        )
      ),
      e('div', { style:{ display:'flex', gap:10, justifyContent:'flex-end', paddingTop:8, borderTop:`1px solid ${T.border}` }},
        e(Btn, { variant:'outline', onClick:()=>setModal(null) }, 'Annulla'),
        e(Btn, { variant:'green', onClick:save }, 'Salva')
      )
    )
  );

  // ── MODAL VIEW
  const modalView = modal && modal!=='new' && e(Modal, { open:true, onClose:()=>setModal(null), title:'Post Instagram' },
    e('div', { style:{ display:'flex', flexDirection:'column', gap:16 }},
      e('div', { style:{ background:T.ink, color:'#fff', borderRadius:3, padding:'18px 20px', fontFamily:BODY, fontSize:14, lineHeight:1.8, borderLeft:`4px solid ${T.green}` }}, modal.caption),
      modal.tags.length>0 && e('div', { style:{ fontSize:12, color:T.greenM, fontFamily:MONO }}, modal.tags.join(' ')),
      e('div', { style:{ display:'flex', gap:8, alignItems:'center' }},
        e(StatusBadge, { status:modal.status }),
        modal.date && e('span', { style:{ fontSize:11, color:T.grey, fontFamily:MONO }}, modal.date)
      ),
      e('div', {},
        e('div', { style:{ fontFamily:MONO, fontSize:10, color:T.grey, marginBottom:8, letterSpacing:'0.12em', textTransform:'uppercase' }}, 'Cambia stato'),
        e('div', { style:{ display:'flex', gap:8, flexWrap:'wrap' }},
          ...['idea','bozza','pronto','pub'].map(s =>
            e(Btn, { key:s, small:true, variant:modal.status===s?'green':'outline', onClick:()=>{ setStatus(modal.id,s); setModal(p=>({...p,status:s})); }}, s)
          )
        )
      ),
      e('div', { style:{ display:'flex', gap:10, paddingTop:8, borderTop:`1px solid ${T.border}` }},
        e(Btn, { variant:'outline', small:true, onClick:()=>startEdit(modal) }, 'Modifica'),
        e(Btn, { variant:'outline', small:true, style:{color:T.red,borderColor:T.red}, onClick:()=>del(modal.id) }, 'Elimina'),
        e('div', { style:{ marginLeft:'auto' }}, e(Btn, { small:true, onClick:()=>setModal(null) }, 'Chiudi'))
      )
    )
  );

  return e('div', {},
    e(PageTitle, { title:'Social Media', sub:'Calendario editoriale — solo Instagram.' }),
    viewToggle,
    view==='mese' && monthView,
    view==='settimana' && weekView,
    view==='lista' && listView,
    modalNew,
    modalView
  );
}
