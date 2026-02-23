function Moodboard() {
  const [boards,   setBoards]   = React.useState([]);
  const [active,   setActive]   = React.useState(null);
  const [modal,    setModal]    = React.useState(null);
  const [newName,  setNewName]  = React.useState('');
  const [iType,    setIType]    = React.useState('image');
  const [iText,    setIText]    = React.useState('');
  const [iBg,      setIBg]      = React.useState('#FFFFFF');
  const [iColor,   setIColor]   = React.useState('#1C1C1A');
  const [iSize,    setISize]    = React.useState('medium');
  const [iPhoto,   setIPhoto]   = React.useState(null);
  const fileRef = React.useRef();
  const e = React.createElement;

  const SIZES = { small:{w:150,h:130}, medium:{w:230,h:190}, large:{w:320,h:250}, wide:{w:360,h:170}, tall:{w:190,h:290} };
  const BG_COLS   = ['#FFFFFF','#1C1C1A','#F7F4EE','#EBF0E4','#F0E4E4','#EDE8F5','#FFF8E0','#E8F2FF'];
  const TEXT_COLS = ['#1C1C1A','#FFFFFF','#4A5E35','#7A1E1E','#7A3A6B','#4A3A7A','#7A4A1A'];
  const rnd = (a,b) => Math.floor(Math.random()*(b-a)+a);

  const board = boards.find(b=>b.id===active);

  const createBoard = () => {
    if(!newName.trim()) return;
    const id=Date.now();
    setBoards(bs=>[...bs,{ id, name:newName, items:[], date:new Date().toLocaleDateString('it-IT') }]);
    setActive(id); setNewName(''); setModal(null);
  };
  const delBoard = id => { setBoards(bs=>bs.filter(b=>b.id!==id)); if(active===id) setActive(null); };

  const handlePhoto = ev => {
    const f=ev.target.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=e2=>setIPhoto(e2.target.result);
    r.readAsDataURL(f);
  };

  const addItem = () => {
    if(iType==='image' && !iPhoto) return;
    if(iType==='text'  && !iText.trim()) return;
    const {w,h}=SIZES[iSize];
    setBoards(bs=>bs.map(b=>b.id===active?{...b,items:[...b.items,{
      id:Date.now(), type:iType, text:iText, bg:iBg, color:iColor,
      photo:iPhoto, size:iSize, w, h,
      x:rnd(20,280), y:rnd(20,180), rotation:rnd(-4,5),
    }]}:b));
    setIPhoto(null); setIText(''); setModal(null);
  };

  const delItem = itemId => setBoards(bs=>bs.map(b=>b.id===active?{...b,items:b.items.filter(i=>i.id!==itemId)}:b));

  // DRAG
  const onMouseDown = (ev, itemId) => {
    ev.preventDefault();
    const sx=ev.clientX, sy=ev.clientY;
    const it=board.items.find(i=>i.id===itemId);
    const ox=it.x, oy=it.y;
    const onMove = e2 => {
      setBoards(bs=>bs.map(b=>b.id===active?{...b,items:b.items.map(i=>i.id===itemId?{...i,x:ox+(e2.clientX-sx),y:oy+(e2.clientY-sy)}:i)}:b));
    };
    const onUp = ()=>{ window.removeEventListener('mousemove',onMove); window.removeEventListener('mouseup',onUp); };
    window.addEventListener('mousemove',onMove);
    window.addEventListener('mouseup',onUp);
  };

  // ── BOARDS LIST
  if(!active) return e('div', {},
    e(PageTitle, { title:'Moodboard', sub:'Crea tavole visive con immagini e testo.' }),
    e('div', { style:{ marginBottom:24 }}, e(Btn, { onClick:()=>{ setNewName(''); setModal('new-board'); }, variant:'green' }, '+ Nuovo moodboard')),
    boards.length===0
      ? e(EmptyState, { title:'Nessun moodboard', sub:'Crea il primo — trascina immagini e testi liberamente.', action:e(Btn,{onClick:()=>{ setNewName(''); setModal('new-board'); },variant:'green'},'+ Crea') })
      : e('div', { style:{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))', gap:16 }},
          ...boards.map(b => {
            const prev=b.items.find(i=>i.photo);
            return e('div', { key:b.id, onClick:()=>setActive(b.id), style:{
              border:`1.5px solid ${T.border}`, borderRadius:4, overflow:'hidden',
              background:T.white, cursor:'pointer', transition:'all .15s',
            },
              onMouseEnter:ev=>{ ev.currentTarget.style.borderColor=T.greyL; ev.currentTarget.style.boxShadow='0 6px 20px rgba(0,0,0,0.07)'; },
              onMouseLeave:ev=>{ ev.currentTarget.style.borderColor=T.border; ev.currentTarget.style.boxShadow='none'; },
            },
              e('div', { style:{ height:150, background:prev?`url(${prev.photo}) center/cover`:'#F0EDE8', display:'flex', alignItems:'center', justifyContent:'center' }},
                !prev && e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:32, color:T.greyL, textTransform:'uppercase', letterSpacing:'0.06em' }}, 'MB')
              ),
              e('div', { style:{ padding:'13px 16px', display:'flex', alignItems:'center', gap:10 }},
                e('div', { style:{ flex:1 }},
                  e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:16, textTransform:'uppercase', letterSpacing:'0.04em' }}, b.name),
                  e('div', { style:{ fontSize:11, color:T.grey, fontFamily:MONO }}, `${b.items.length} elementi · ${b.date}`)
                ),
                e('button', { onClick:ev=>{ ev.stopPropagation(); delBoard(b.id); }, style:{ background:'none', border:'none', cursor:'pointer', color:T.grey, fontSize:18 }}, '×')
              )
            );
          })
        ),

    modal==='new-board' && e('div', { onClick:()=>setModal(null), style:{ position:'fixed', inset:0, background:'rgba(28,28,26,0.65)', backdropFilter:'blur(6px)', zIndex:500, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }},
      e('div', { onClick:ev=>ev.stopPropagation(), style:{ background:T.paper, borderRadius:4, border:`1.5px solid ${T.border}`, width:'100%', maxWidth:380, padding:28 }},
        e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:22, textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:20 }}, 'Nuovo moodboard'),
        e('input', { autoFocus:true, value:newName, onChange:ev=>setNewName(ev.target.value), onKeyDown:ev=>ev.key==='Enter'&&createBoard(),
          placeholder:'Nome del moodboard...',
          style:{ background:T.white, border:`2px solid ${T.border}`, borderRadius:3, padding:'11px 13px', fontFamily:BODY, fontSize:15, color:T.ink, outline:'none', width:'100%', marginBottom:16 }
        }),
        e('div', { style:{ display:'flex', gap:10, justifyContent:'flex-end' }},
          e(Btn, { variant:'outline', onClick:()=>setModal(null) }, 'Annulla'),
          e(Btn, { variant:'green', onClick:createBoard }, 'Crea')
        )
      )
    )
  );

  // ── CANVAS
  return e('div', {},
    e('div', { style:{ display:'flex', gap:10, alignItems:'center', marginBottom:20, flexWrap:'wrap' }},
      e(Btn, { variant:'outline', small:true, onClick:()=>setActive(null) }, '← Moodboard'),
      e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:20, textTransform:'uppercase', letterSpacing:'0.04em', flex:1 }}, board.name),
      e(Btn, { variant:'green', onClick:()=>{ setIType('image'); setIText(''); setIBg('#FFFFFF'); setIColor('#1C1C1A'); setISize('medium'); setIPhoto(null); setModal('add'); }}, '+ Aggiungi')
    ),

    // Canvas
    e('div', { style:{
      position:'relative', width:'100%', height:680, minHeight:400,
      background:'#F4F1EB',
      backgroundImage:'radial-gradient(circle, #CBC7BE 1px, transparent 1px)',
      backgroundSize:'22px 22px',
      borderRadius:4, border:`1.5px solid ${T.border}`, overflow:'hidden', userSelect:'none',
    }},
      board.items.length===0 && e('div', { style:{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12 }},
        e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:28, textTransform:'uppercase', color:T.greyL, letterSpacing:'0.06em' }}, 'Board vuoto'),
        e('div', { style:{ fontSize:14, color:T.grey, fontFamily:BODY }}, 'Aggiungi immagini e blocchi testo'),
        e(Btn, { small:true, variant:'green', onClick:()=>setModal('add') }, '+ Aggiungi')
      ),
      ...board.items.map(item =>
        e('div', { key:item.id, onMouseDown:ev=>onMouseDown(ev,item.id), style:{
          position:'absolute', left:item.x, top:item.y, width:item.w, height:item.h,
          transform:`rotate(${item.rotation}deg)`, cursor:'grab',
          border:`1.5px solid rgba(0,0,0,0.14)`, borderRadius:3,
          boxShadow:'2px 4px 14px rgba(0,0,0,0.1)', overflow:'hidden',
          background:item.bg, zIndex:10,
        }},
          item.type==='image' && item.photo && e('img', { src:item.photo, alt:'', style:{ width:'100%', height:'100%', objectFit:'cover', display:'block', pointerEvents:'none' }}),
          item.type==='text' && e('div', { style:{ width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', padding:14, color:item.color, fontFamily:DISPLAY, fontWeight:800, fontSize:15, lineHeight:1.4, textAlign:'center', textTransform:'uppercase', letterSpacing:'0.04em' }}, item.text),
          e('button', { onClick:()=>delItem(item.id), style:{ position:'absolute', top:4, right:4, background:'rgba(0,0,0,0.55)', color:'#fff', border:'none', borderRadius:'50%', width:20, height:20, fontSize:12, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', opacity:0, transition:'opacity .15s' },
            onMouseEnter:ev=>ev.currentTarget.style.opacity='1',
            onMouseLeave:ev=>ev.currentTarget.style.opacity='0',
          }, '×')
        )
      )
    ),

    // ADD MODAL
    modal==='add' && e('div', { onClick:()=>setModal(null), style:{ position:'fixed', inset:0, background:'rgba(28,28,26,0.65)', backdropFilter:'blur(6px)', zIndex:500, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }},
      e('div', { onClick:ev=>ev.stopPropagation(), style:{ background:T.paper, borderRadius:4, border:`1.5px solid ${T.border}`, width:'100%', maxWidth:500, maxHeight:'90vh', overflow:'auto', padding:26 }},
        e('div', { style:{ fontFamily:DISPLAY, fontWeight:800, fontSize:20, textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:20 }}, 'Aggiungi elemento'),

        // type toggle
        e('div', { style:{ display:'flex', border:`2px solid ${T.ink}`, overflow:'hidden', borderRadius:3, marginBottom:20, width:'fit-content' }},
          [['image','Immagine'],['text','Testo']].map(([v,l]) =>
            e('button', { key:v, onClick:()=>setIType(v), style:{ background:iType===v?T.ink:'transparent', color:iType===v?'#fff':T.grey, border:'none', padding:'7px 20px', fontFamily:DISPLAY, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em', fontSize:12, cursor:'pointer', transition:'all .14s' }}, l)
          )
        ),

        e('div', { style:{ display:'flex', flexDirection:'column', gap:14 }},
          iType==='image' && e('div', {},
            e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, marginBottom:6 }}, 'Immagine'),
            iPhoto
              ? e('div', { style:{ position:'relative', borderRadius:3, overflow:'hidden', height:160 }},
                  e('img', { src:iPhoto, alt:'', style:{ width:'100%', height:'100%', objectFit:'cover' }}),
                  e('button', { onClick:()=>setIPhoto(null), style:{ position:'absolute', top:8, right:8, background:'rgba(0,0,0,0.55)', color:'#fff', border:'none', borderRadius:'50%', width:24, height:24, cursor:'pointer' }}, '×')
                )
              : e('div', { onClick:()=>fileRef.current.click(), style:{ border:`2px dashed ${T.border}`, borderRadius:3, height:90, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:13, color:T.grey, fontFamily:BODY }}, 'Carica immagine')
          ),
          e('input', { ref:fileRef, type:'file', accept:'image/*', onChange:handlePhoto, style:{ display:'none' }}),

          iType==='text' && e('div', { style:{ display:'flex', flexDirection:'column', gap:12 }},
            e('div', {},
              e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, marginBottom:6 }}, 'Testo'),
              e('textarea', { value:iText, onChange:ev=>setIText(ev.target.value), placeholder:'Scrivi il testo...', rows:3, style:{ background:T.white, border:`1.5px solid ${T.border}`, borderRadius:3, padding:'10px 13px', fontFamily:BODY, fontSize:14, color:T.ink, outline:'none', width:'100%', resize:'none' }})
            ),
            e('div', {},
              e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, marginBottom:6 }}, 'Sfondo'),
              e('div', { style:{ display:'flex', gap:6, flexWrap:'wrap' }},
                ...BG_COLS.map(c => e('div', { key:c, onClick:()=>setIBg(c), style:{ width:30,height:30,background:c,borderRadius:3,border:`2px solid ${iBg===c?T.ink:T.border}`,cursor:'pointer' }}))
              )
            ),
            e('div', {},
              e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, marginBottom:6 }}, 'Colore testo'),
              e('div', { style:{ display:'flex', gap:6, flexWrap:'wrap' }},
                ...TEXT_COLS.map(c => e('div', { key:c, onClick:()=>setIColor(c), style:{ width:30,height:30,background:c,borderRadius:3,border:`2px solid ${iColor===c?T.red:T.border}`,cursor:'pointer' }}))
              )
            )
          ),

          // size
          e('div', {},
            e('div', { style:{ fontFamily:MONO, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:T.grey, marginBottom:6 }}, 'Dimensione'),
            e('div', { style:{ display:'flex', gap:6, flexWrap:'wrap' }},
              ...Object.keys(SIZES).map(s => e('button', { key:s, onClick:()=>setISize(s), style:{
                border:`2px solid ${iSize===s?T.ink:T.border}`, background:iSize===s?T.ink:'transparent',
                color:iSize===s?'#fff':T.grey, borderRadius:3, padding:'5px 14px',
                fontFamily:DISPLAY, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em', fontSize:11, cursor:'pointer',
              }}, s))
            )
          ),

          e('div', { style:{ display:'flex', gap:10, justifyContent:'flex-end', paddingTop:8, borderTop:`1px solid ${T.border}` }},
            e(Btn, { variant:'outline', onClick:()=>setModal(null) }, 'Annulla'),
            e(Btn, { variant:'green', onClick:addItem }, 'Aggiungi al board')
          )
        )
      )
    )
  );
}
