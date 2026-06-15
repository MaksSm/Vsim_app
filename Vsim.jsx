import { useState, useEffect, createContext, useContext, useRef } from "react";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TRANSLATIONS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const LANG = {
  uk: {
    app: "Мій простір",
    tabs: { clothes:"Одяг", notes:"Нотатки", books:"Читання", schedule:"Графік", settings:"Налаш." },
    clothes: {
      title:"Гардероб", add:"+ Річ",
      stats:["Речей","Брудних","В черзі"],
      filters:["Всі","Брудні","Черга"],
      dirt:["Чистий","Носили","Трохи брудний","Брудний","Дуже брудний"],
      cats:["Верхній одяг","Светри","Футболки","Штани","Спідниці/Сукні","Білизна","Шкарпетки","Спортивний","Інше"],
      empty:"Додайте першу річ до гардеробу 👕",
      form:{ title:"Нова річ", name:"Назва", ph:"Чорна куртка...", cat:"Категорія", qty:"Кількість", state:"Стан", photo:"Фото", cancel:"Скасувати", save:"Додати", washed:"✓ Випрано", queue:"🧺 Черга" },
    },
    notes: {
      title:"Нотатки", ph:"Думка, задача, ідея...",
      addEvent:"📅 Подія", noEvent:"Без дати", dateLbl:"Дата", timeLbl:"Час", save:"Зберегти",
      ics:"📅 Зберегти як подію (.ics)", icsOk:"✅ Файл завантажено — відкрийте в Календарі",
      empty:"Записуйте думки та задачі тут 📝",
    },
    books: {
      title:"Читацький щоденник", add:"+ Книга",
      stats:["Читаю","Прочитано","Хочу читати"],
      statuses:{ reading:"Читаю зараз", done:"Прочитано", want:"Хочу прочитати", paused:"На паузі" },
      emojis:{ reading:"📖", done:"✅", want:"📚", paused:"⏸️" },
      filterKeys:["all","reading","done","want"],
      filters:["Всі","Читаю","Прочитано","Хочу"],
      empty:"Додайте першу книгу до щоденника 📚",
      form:{ title:"Нова книга", name:"Назва *", namePh:"Кобзар...", author:"Автор", authorPh:"Тарас Шевченко", status:"Статус", rating:"Оцінка", cancel:"Скасувати", save:"Додати" },
      detail:{ start:"Почав читати", end:"Дочитав", notes:"Нотатки та враження", notesPh:"Думки про книгу...", del:"Видалити", close:"Закрити" },
    },
    schedule: {
      title:"Графік",
      days:["Нд","Пн","Вт","Ср","Чт","Пт","Сб"],
      today:"Сьогодні", allDone:"🎉 Всі блоки виконано!",
      empty:"Немає блоків для цього дня. Натисніть +",
      form:{ title:"Новий блок", name:"Назва", namePh:"Ранкова зарядка...", time:"Час початку", dur:"Тривалість (хв)", days:"Дні тижня", color:"Колір", cancel:"Скасувати", save:"Додати" },
    },
    settings: {
      title:"Налаштування", lang:"Мова", langOpts:["Українська 🇺🇦","English 🇬🇧"],
      theme:"Тема", themeOpts:["Світла ☀️","Темна 🌙"],
      data:"Дані", export:"Експортувати (JSON)", exportOk:"✅ Збережено",
      clear:"🗑  Видалити всі дані", clearAsk:"Всі дані буде видалено. Продовжити?",
      about:"Про застосунок", ver:"Версія 1.0.0",
      desc:"Персональний суперап — гардероб, нотатки, читання та графік. Без реклами, без хмари.",
      deploy:"Деплой та App Store",
      deploySteps:["1. npm create vite@latest myapp -- --template react","2. Замініть src/App.jsx цим файлом","3. npm install && npm run build","4. Vercel / Netlify: перетягніть папку dist","5. iOS App Store: npm install @capacitor/core @capacitor/ios && npx cap init && npx cap add ios && npx cap open ios"],
    },
  },
  en: {
    app: "My Space",
    tabs: { clothes:"Wardrobe", notes:"Notes", books:"Reading", schedule:"Schedule", settings:"Settings" },
    clothes: {
      title:"Wardrobe", add:"+ Item",
      stats:["Items","Need wash","In queue"],
      filters:["All","Dirty","Queue"],
      dirt:["Clean","Worn","Slightly dirty","Dirty","Very dirty"],
      cats:["Outerwear","Sweaters","T-shirts","Pants","Skirts/Dresses","Underwear","Socks","Sportswear","Other"],
      empty:"Add your first clothing item 👕",
      form:{ title:"New item", name:"Name", ph:"Black jacket...", cat:"Category", qty:"Quantity", state:"Condition", photo:"Photo", cancel:"Cancel", save:"Add", washed:"✓ Mark washed", queue:"🧺 Queue" },
    },
    notes: {
      title:"Notes", ph:"Thought, task, idea...",
      addEvent:"📅 Add date", noEvent:"No date", dateLbl:"Date", timeLbl:"Time", save:"Save",
      ics:"📅 Save as event (.ics)", icsOk:"✅ Downloaded — open in Calendar",
      empty:"Capture your thoughts and tasks here 📝",
    },
    books: {
      title:"Reading Journal", add:"+ Book",
      stats:["Reading","Finished","Want to read"],
      statuses:{ reading:"Reading now", done:"Finished", want:"Want to read", paused:"On hold" },
      emojis:{ reading:"📖", done:"✅", want:"📚", paused:"⏸️" },
      filterKeys:["all","reading","done","want"],
      filters:["All","Reading","Finished","Want"],
      empty:"Add your first book to the journal 📚",
      form:{ title:"New book", name:"Title *", namePh:"The Little Prince...", author:"Author", authorPh:"Antoine de Saint-Exupéry", status:"Status", rating:"Rating", cancel:"Cancel", save:"Add" },
      detail:{ start:"Started reading", end:"Finished reading", notes:"Notes & impressions", notesPh:"Thoughts about the book...", del:"Delete", close:"Close" },
    },
    schedule: {
      title:"Schedule",
      days:["Su","Mo","Tu","We","Th","Fr","Sa"],
      today:"Today", allDone:"🎉 All blocks completed!",
      empty:"No blocks for this day. Tap +",
      form:{ title:"New block", name:"Name", namePh:"Morning workout...", time:"Start time", dur:"Duration (min)", days:"Days of week", color:"Color", cancel:"Cancel", save:"Add" },
    },
    settings: {
      title:"Settings", lang:"Language", langOpts:["Українська 🇺🇦","English 🇬🇧"],
      theme:"Theme", themeOpts:["Light ☀️","Dark 🌙"],
      data:"Data", export:"Export (JSON)", exportOk:"✅ Saved",
      clear:"🗑  Clear all data", clearAsk:"All data will be deleted. Continue?",
      about:"About", ver:"Version 1.0.0",
      desc:"Personal super app — wardrobe, notes, reading & schedule. Ad-free, no cloud.",
      deploy:"Deployment & App Store",
      deploySteps:["1. npm create vite@latest myapp -- --template react","2. Replace src/App.jsx with this file","3. npm install && npm run build","4. Vercel / Netlify: drag & drop the dist folder","5. iOS App Store: npm install @capacitor/core @capacitor/ios && npx cap init && npx cap add ios && npx cap open ios"],
    },
  },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DESIGN SYSTEM
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const THEMES = {
  light:{ bg:"#F7F7FC", card:"#FFFFFF", input:"#F0F0F8", border:"rgba(0,0,0,0.06)", text:"#1C1C28", muted:"#8E8EA0", shadow:"0 2px 12px rgba(100,100,200,0.07),0 1px 3px rgba(0,0,0,0.05)", nav:"rgba(255,255,255,0.88)", isDark:false },
  dark:{  bg:"#111118", card:"#1C1C28", input:"#252536", border:"rgba(255,255,255,0.07)", text:"#E8E8F4", muted:"#6A6A8A", shadow:"0 2px 12px rgba(0,0,0,0.5)", nav:"rgba(17,17,24,0.92)", isDark:true },
};
const ACCENT = { clothes:"#7C6EFA", notes:"#FF6B6B", books:"#06C780", schedule:"#FF9500", settings:"#8E8EA0" };
const TABS   = ["clothes","notes","books","schedule","settings"];
const EMOJI  = { clothes:"👕", notes:"📝", books:"📚", schedule:"📅", settings:"⚙️" };
const DIRT_C = ["#06C780","#8E8EA0","#FF9500","#FF6B6B","#CC3030"];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HELPERS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const lsGet = (k) => { try { const v=localStorage.getItem("sa_"+k); return v?JSON.parse(v):null; } catch { return null; } };
const lsSet = (k,v) => { try { localStorage.setItem("sa_"+k,JSON.stringify(v)); } catch(e) { if(e.name!=="QuotaExceededError") console.error(e); } };

async function compressImg(file, max=380, q=0.72) {
  return new Promise(res => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(max/img.width, max/img.height, 1);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width*scale);
        canvas.height = Math.round(img.height*scale);
        canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
        res(canvas.toDataURL("image/jpeg",q));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function downloadICS(text, date, time) {
  const p = n => String(n).padStart(2,"0");
  const now = new Date();
  const stamp = `${now.getFullYear()}${p(now.getMonth()+1)}${p(now.getDate())}T${p(now.getHours())}${p(now.getMinutes())}00Z`;
  let dtS, dtE, allDay=false;
  if (date && time) {
    const d = new Date(`${date}T${time}`);
    const f = dt => `${dt.getFullYear()}${p(dt.getMonth()+1)}${p(dt.getDate())}T${p(dt.getHours())}${p(dt.getMinutes())}00`;
    dtS = f(d); d.setHours(d.getHours()+1); dtE = f(d);
  } else if (date) {
    allDay=true; dtS=date.replace(/-/g,"");
    const d=new Date(date); d.setDate(d.getDate()+1);
    dtE=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`;
  } else {
    allDay=true; dtS=`${now.getFullYear()}${p(now.getMonth()+1)}${p(now.getDate())}`;
    const d=new Date(now); d.setDate(d.getDate()+1);
    dtE=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`;
  }
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT",
    `DTSTAMP:${stamp}`,`DTSTART${allDay?";VALUE=DATE":""}:${dtS}`,`DTEND${allDay?";VALUE=DATE":""}:${dtE}`,
    `SUMMARY:${text.split("\n")[0].slice(0,80)}`,`DESCRIPTION:${text.replace(/\n/g,"\\n")}`,
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));
  Object.assign(document.createElement("a"),{href:url,download:"event.ics"}).click();
  URL.revokeObjectURL(url);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONTEXT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const Ctx = createContext({});
const useCtx = () => useContext(Ctx);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SHARED MICRO-COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Sheet({ onClose, children }) {
  const { th } = useCtx();
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",zIndex:200,display:"flex",alignItems:"flex-end",justifyContent:"center",backdropFilter:"blur(4px)"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:th.card,borderRadius:"22px 22px 0 0",padding:"20px 18px",width:"100%",maxWidth:480,maxHeight:"88vh",overflowY:"auto",display:"flex",flexDirection:"column",gap:13,boxShadow:"0 -4px 40px rgba(0,0,0,0.18)"}}>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children, row }) {
  const { th } = useCtx();
  return (
    <div style={row?{display:"flex",gap:8}:{}}>
      {label && <div style={{fontSize:12,color:th.muted,marginBottom:5,fontWeight:500}}>{label}</div>}
      {children}
    </div>
  );
}

function Stars({ val=0, onChange, size=22 }) {
  const { th } = useCtx();
  return (
    <div style={{display:"flex",gap:2}}>
      {[1,2,3,4,5].map(r=>(
        <button key={r} onClick={()=>onChange(r===val?0:r)} style={{background:"none",border:"none",fontSize:size,cursor:"pointer",color:r<=val?"#FFB800":th.border,padding:"0 2px",lineHeight:1}}>★</button>
      ))}
    </div>
  );
}

function Empty({ text }) {
  const { th } = useCtx();
  return (
    <div style={{textAlign:"center",color:th.muted,padding:"52px 24px",fontSize:14,lineHeight:1.6}}>
      {text}
    </div>
  );
}

function Inp({ ...p }) {
  const { th } = useCtx();
  return <input {...p} style={{background:th.input,border:"none",borderRadius:11,padding:"11px 14px",color:th.text,fontSize:14,width:"100%",boxSizing:"border-box",outline:"none",fontFamily:"inherit",...p.style}} />;
}
function Sel({ children, ...p }) {
  const { th } = useCtx();
  return <select {...p} style={{background:th.input,border:"none",borderRadius:11,padding:"11px 14px",color:th.text,fontSize:14,width:"100%",boxSizing:"border-box",outline:"none",fontFamily:"inherit",...p.style}}>{children}</select>;
}
function Txta({ ...p }) {
  const { th } = useCtx();
  return <textarea {...p} style={{background:th.input,border:"none",borderRadius:11,padding:"11px 14px",color:th.text,fontSize:14,width:"100%",boxSizing:"border-box",outline:"none",fontFamily:"inherit",resize:"none",minHeight:80,...p.style}} />;
}

function Card({ children, accent, style={} }) {
  const { th } = useCtx();
  return (
    <div style={{background:th.card,borderRadius:18,padding:"14px 16px",marginBottom:10,boxShadow:th.shadow,borderLeft:accent?`3px solid ${accent}`:"none",...style}}>
      {children}
    </div>
  );
}

function Btn({ children, color, ghost, style={}, ...p }) {
  const { th } = useCtx();
  const base = ghost
    ? {background:th.input,color:th.text,border:"none"}
    : {background:color||ACCENT.clothes,color:"#fff",border:"none"};
  return <button {...p} style={{...base,borderRadius:11,padding:"10px 18px",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit",...style}}>{children}</button>;
}

function Pill({ active, color, onClick, children, style={} }) {
  const { th } = useCtx();
  return (
    <button onClick={onClick} style={{padding:"5px 14px",borderRadius:20,border:`1.5px solid ${active?color:th.border}`,background:active?color+"22":"transparent",color:active?color:th.muted,fontSize:12,cursor:"pointer",fontWeight:active?600:400,fontFamily:"inherit",...style}}>
      {children}
    </button>
  );
}

function StatBar({ stats, color }) {
  const { th } = useCtx();
  return (
    <div style={{display:"grid",gridTemplateColumns:`repeat(${stats.length},1fr)`,gap:8,marginBottom:16}}>
      {stats.map(s=>(
        <div key={s.label} style={{background:th.card,borderRadius:16,padding:"12px 8px",textAlign:"center",boxShadow:th.shadow}}>
          <div style={{fontSize:26,fontWeight:700,color:s.color||color}}>{s.val}</div>
          <div style={{fontSize:10,color:th.muted,marginTop:3,lineHeight:1.3}}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CLOTHES TAB
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ClothesTab({ data, onChange }) {
  const { t, th } = useCtx();
  const tx = t.clothes;
  const [filter, setFilter] = useState(0);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name:"", category:tx.cats[2], quantity:1, dirt:0, photo:null });
  const fileRef = useRef();
  const [compressing, setCompressing] = useState(false);

  const save = (next) => { onChange(next); lsSet("clothes",next); };

  const addItem = () => {
    if (!form.name.trim()) return;
    save([...data, { ...form, id:Date.now() }]);
    setForm({ name:"", category:tx.cats[2], quantity:1, dirt:0, photo:null });
    setShowAdd(false);
  };

  const upd = (id, patch) => save(data.map(c=>c.id===id?{...c,...patch}:c));
  const remove = (id) => save(data.filter(c=>c.id!==id));

  const onPhoto = async (e, id) => {
    const file = e.target.files[0]; if (!file) return;
    if (id === "new") { setCompressing(true); const p=await compressImg(file); setForm(f=>({...f,photo:p})); setCompressing(false); }
    else { const p=await compressImg(file); upd(id,{photo:p}); }
  };

  const filtered = filter===0?data : filter===1?data.filter(c=>c.dirt>=2) : data.filter(c=>c.inLaundry);

  return (
    <div>
      <StatBar color={ACCENT.clothes} stats={[
        {label:tx.stats[0], val:data.reduce((s,c)=>s+(c.quantity||1),0)},
        {label:tx.stats[1], val:data.filter(c=>c.dirt>=2).length, color:ACCENT.notes},
        {label:tx.stats[2], val:data.filter(c=>c.inLaundry).length, color:ACCENT.schedule},
      ]}/>

      <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
        {tx.filters.map((f,i)=><Pill key={i} active={filter===i} color={ACCENT.clothes} onClick={()=>setFilter(i)}>{f}</Pill>)}
        <Btn color={ACCENT.clothes} style={{marginLeft:"auto",padding:"5px 14px",fontSize:13}} onClick={()=>setShowAdd(true)}>{tx.add}</Btn>
      </div>

      {filtered.length===0 ? <Empty text={tx.empty}/> : filtered.map(item=>(
        <Card key={item.id} accent={DIRT_C[item.dirt]}>
          <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
            {/* Photo */}
            <div style={{position:"relative",flexShrink:0}}>
              <label style={{cursor:"pointer"}}>
                <input type="file" accept="image/*" style={{display:"none"}} onChange={e=>onPhoto(e,item.id)}/>
                <div style={{width:56,height:56,borderRadius:12,background:th.input,overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>
                  {item.photo ? <img src={item.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/> : "📷"}
                </div>
              </label>
            </div>
            {/* Info */}
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <div style={{fontWeight:700,fontSize:15,color:th.text}}>{item.name}</div>
                  <div style={{fontSize:12,color:th.muted,marginTop:1}}>{item.category} · {item.quantity} шт</div>
                </div>
                <div style={{display:"flex",gap:5}}>
                  <button onClick={()=>upd(item.id,{inLaundry:!item.inLaundry})} style={{background:item.inLaundry?ACCENT.schedule+"22":th.input,border:`1px solid ${item.inLaundry?ACCENT.schedule:th.border}`,borderRadius:8,padding:"4px 9px",fontSize:14,cursor:"pointer",color:item.inLaundry?ACCENT.schedule:th.muted}}>🧺</button>
                  <button onClick={()=>remove(item.id)} style={{background:"none",border:"none",color:th.muted,cursor:"pointer",fontSize:18,lineHeight:1}}>×</button>
                </div>
              </div>
              {/* Dirt bar */}
              <div style={{marginTop:8}}>
                <div style={{display:"flex",gap:3,marginBottom:4}}>
                  {DIRT_C.map((c,i)=>(
                    <button key={i} onClick={()=>upd(item.id,{dirt:i})} title={tx.dirt[i]} style={{flex:1,height:6,borderRadius:3,border:"none",cursor:"pointer",background:item.dirt>=i?c:th.input,transition:"background .2s"}}/>
                  ))}
                </div>
                <div style={{fontSize:11,color:DIRT_C[item.dirt],fontWeight:500}}>
                  {tx.dirt[item.dirt]}{item.inLaundry&&<span style={{color:ACCENT.schedule}}> · В черзі</span>}
                </div>
              </div>
            </div>
          </div>
          {item.inLaundry&&(
            <Btn color={ACCENT.books} style={{marginTop:10,width:"100%",padding:"7px",fontSize:12}} onClick={()=>upd(item.id,{dirt:0,inLaundry:false})}>{tx.form.washed}</Btn>
          )}
        </Card>
      ))}

      {showAdd&&(
        <Sheet onClose={()=>setShowAdd(false)}>
          <div style={{fontSize:17,fontWeight:700,color:th.text}}>{tx.form.title}</div>
          {/* Photo preview */}
          <label style={{cursor:"pointer",display:"block"}}>
            <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>onPhoto(e,"new")}/>
            <div style={{width:"100%",height:120,borderRadius:14,background:th.input,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",fontSize:14,color:th.muted,fontWeight:500}}>
              {compressing?"Обробка...":(form.photo?<img src={form.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>:`📷 ${tx.form.photo}`)}
            </div>
          </label>
          <Field label={tx.form.name}><Inp value={form.name} autoFocus onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder={tx.form.ph}/></Field>
          <Field label={tx.form.cat}><Sel value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))}>{tx.cats.map(c=><option key={c}>{c}</option>)}</Sel></Field>
          <Field label={tx.form.qty}>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <Btn ghost style={{padding:"8px 18px",fontSize:18}} onClick={()=>setForm(f=>({...f,quantity:Math.max(1,f.quantity-1)}))}>−</Btn>
              <span style={{flex:1,textAlign:"center",fontSize:20,fontWeight:700,color:th.text}}>{form.quantity}</span>
              <Btn ghost style={{padding:"8px 18px",fontSize:18}} onClick={()=>setForm(f=>({...f,quantity:f.quantity+1}))}>+</Btn>
            </div>
          </Field>
          <Field label={tx.form.state}>
            <div style={{display:"flex",gap:5}}>
              {tx.dirt.map((d,i)=>(
                <button key={i} onClick={()=>setForm(f=>({...f,dirt:i}))} style={{flex:1,padding:"6px 3px",borderRadius:8,border:`2px solid ${form.dirt===i?DIRT_C[i]:th.border}`,background:form.dirt===i?DIRT_C[i]+"22":"transparent",color:DIRT_C[i],fontSize:10,cursor:"pointer",fontWeight:500,lineHeight:1.4}}>{d}</button>
              ))}
            </div>
          </Field>
          <div style={{display:"flex",gap:8}}>
            <Btn ghost style={{flex:1}} onClick={()=>setShowAdd(false)}>{tx.form.cancel}</Btn>
            <Btn color={ACCENT.clothes} style={{flex:1}} onClick={addItem}>{tx.form.save}</Btn>
          </div>
        </Sheet>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// NOTES TAB
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function NotesTab({ data, onChange }) {
  const { t, th } = useCtx();
  const tx = t.notes;
  const [text, setText] = useState("");
  const [withDate, setWithDate] = useState(false);
  const [eDate, setEDate] = useState("");
  const [eTime, setETime] = useState("");
  const [icsStatus, setIcsStatus] = useState({});

  const save = (next) => { onChange(next); lsSet("notes",next); };

  const add = () => {
    if (!text.trim()) return;
    save([{id:Date.now(),text:text.trim(),created:new Date().toISOString(),eDate:eDate||null,eTime:eTime||null},...data]);
    setText(""); setEDate(""); setETime(""); setWithDate(false);
  };

  const remove = (id) => save(data.filter(n=>n.id!==id));

  const doICS = (note) => {
    downloadICS(note.text, note.eDate, note.eTime);
    setIcsStatus(p=>({...p,[note.id]:true}));
  };

  const fmt = iso => new Date(iso).toLocaleString("uk-UA",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});

  return (
    <div>
      <Card style={{borderColor:ACCENT.notes+"33",border:`1px solid ${ACCENT.notes+"33"}`}}>
        <Txta placeholder={tx.ph} value={text} onChange={e=>setText(e.target.value)} style={{marginBottom:8}}/>
        {withDate&&(
          <div style={{display:"flex",gap:8,marginBottom:8}}>
            <div style={{flex:1}}><div style={{fontSize:11,color:th.muted,marginBottom:4}}>{tx.dateLbl}</div><Inp type="date" value={eDate} onChange={e=>setEDate(e.target.value)}/></div>
            <div style={{flex:1}}><div style={{fontSize:11,color:th.muted,marginBottom:4}}>{tx.timeLbl}</div><Inp type="time" value={eTime} onChange={e=>setETime(e.target.value)}/></div>
          </div>
        )}
        <div style={{display:"flex",gap:8}}>
          <Btn ghost style={{fontSize:12,padding:"8px 12px",borderColor:withDate?ACCENT.notes:th.border,color:withDate?ACCENT.notes:th.muted,border:`1.5px solid ${withDate?ACCENT.notes:th.border}`,background:withDate?ACCENT.notes+"11":"transparent"}} onClick={()=>setWithDate(!withDate)}>
            {withDate?tx.noEvent:tx.addEvent}
          </Btn>
          <Btn color={ACCENT.notes} style={{flex:1,opacity:text.trim()?1:0.4}} onClick={add}>{tx.save}</Btn>
        </div>
      </Card>

      {data.length===0?<Empty text={tx.empty}/>:data.map(note=>(
        <Card key={note.id} accent={ACCENT.notes}>
          <div style={{display:"flex",gap:8,alignItems:"flex-start"}}>
            <div style={{flex:1}}>
              <p style={{margin:0,lineHeight:1.6,whiteSpace:"pre-wrap",fontSize:14,color:th.text}}>{note.text}</p>
              <div style={{fontSize:11,color:th.muted,marginTop:6}}>{fmt(note.created)}</div>
              {note.eDate&&<div style={{fontSize:11,color:ACCENT.notes,marginTop:2}}>📅 {note.eDate}{note.eTime?` о ${note.eTime}`:""}</div>}
            </div>
            <button onClick={()=>remove(note.id)} style={{background:"none",border:"none",color:th.muted,cursor:"pointer",fontSize:18,lineHeight:1,flexShrink:0}}>×</button>
          </div>
          {icsStatus[note.id]
            ?<div style={{fontSize:12,color:ACCENT.books,marginTop:8}}>{tx.icsOk}</div>
            :<Btn ghost style={{marginTop:8,fontSize:12,padding:"7px 12px"}} onClick={()=>doICS(note)}>{tx.ics}</Btn>
          }
        </Card>
      ))}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// BOOKS TAB
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const BOOK_COLORS = { reading:"#7C6EFA", done:"#06C780", want:"#FF9500", paused:"#8E8EA0" };

function BooksTab({ data, onChange }) {
  const { t, th } = useCtx();
  const tx = t.books;
  const [filter, setFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({ title:"", author:"", status:"want", rating:0 });

  const save = (next) => { onChange(next); lsSet("books",next); };
  const upd = (id, patch) => { save(data.map(b=>b.id===id?{...b,...patch}:b)); setDetail(d=>d?.id===id?{...d,...patch}:d); };
  const remove = (id) => { save(data.filter(b=>b.id!==id)); setDetail(null); };
  const add = () => {
    if (!form.title.trim()) return;
    save([...data,{...form,id:Date.now(),startDate:"",endDate:"",notes:""}]);
    setForm({title:"",author:"",status:"want",rating:0}); setShowAdd(false);
  };

  const list = filter==="all"?data:data.filter(b=>b.status===filter);
  const statuses = Object.keys(tx.statuses);

  return (
    <div>
      <StatBar color={ACCENT.books} stats={tx.stats.map((l,i)=>({label:l,val:data.filter(b=>b.status===["reading","done","want"][i]).length,color:Object.values(BOOK_COLORS)[i]}))}/>

      <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
        {tx.filterKeys.map((k,i)=><Pill key={k} active={filter===k} color={ACCENT.books} onClick={()=>setFilter(k)}>{tx.filters[i]}</Pill>)}
        <Btn color={ACCENT.books} style={{marginLeft:"auto",padding:"5px 14px",fontSize:13}} onClick={()=>setShowAdd(true)}>{tx.add}</Btn>
      </div>

      {list.length===0?<Empty text={tx.empty}/>:list.map(b=>{
        const c=BOOK_COLORS[b.status];
        return (
          <Card key={b.id} accent={c} style={{cursor:"pointer"}} onClick={()=>setDetail(b)}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:700,fontSize:15,color:th.text}}>{b.title}</div>
                {b.author&&<div style={{fontSize:12,color:th.muted,marginTop:1}}>{b.author}</div>}
                <div style={{display:"flex",gap:6,marginTop:7,alignItems:"center",flexWrap:"wrap"}}>
                  <span style={{padding:"2px 9px",borderRadius:20,fontSize:11,fontWeight:600,color:c,background:c+"22"}}>{tx.emojis[b.status]} {tx.statuses[b.status]}</span>
                  {b.rating>0&&<span style={{color:"#FFB800",fontSize:13}}>{"★".repeat(b.rating)}{"☆".repeat(5-b.rating)}</span>}
                </div>
                {b.notes&&<div style={{fontSize:12,color:th.muted,marginTop:5,fontStyle:"italic",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.notes}</div>}
              </div>
              <span style={{color:th.muted,fontSize:16,marginLeft:8}}>›</span>
            </div>
          </Card>
        );
      })}

      {showAdd&&(
        <Sheet onClose={()=>setShowAdd(false)}>
          <div style={{fontSize:17,fontWeight:700,color:th.text}}>{tx.form.title}</div>
          <Field label={tx.form.name}><Inp value={form.title} autoFocus onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder={tx.form.namePh}/></Field>
          <Field label={tx.form.author}><Inp value={form.author} onChange={e=>setForm(f=>({...f,author:e.target.value}))} placeholder={tx.form.authorPh}/></Field>
          <Field label={tx.form.status}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
              {statuses.map(s=>{const c=BOOK_COLORS[s]; return (
                <button key={s} onClick={()=>setForm(f=>({...f,status:s}))} style={{padding:"9px 6px",borderRadius:11,border:`2px solid ${form.status===s?c:th.border}`,background:form.status===s?c+"22":"transparent",color:form.status===s?c:th.muted,cursor:"pointer",fontSize:12,fontWeight:500,fontFamily:"inherit"}}>{tx.emojis[s]} {tx.statuses[s]}</button>
              );})}
            </div>
          </Field>
          <Field label={tx.form.rating}><Stars val={form.rating} onChange={r=>setForm(f=>({...f,rating:r}))}/></Field>
          <div style={{display:"flex",gap:8}}>
            <Btn ghost style={{flex:1}} onClick={()=>setShowAdd(false)}>{tx.form.cancel}</Btn>
            <Btn color={ACCENT.books} style={{flex:1}} onClick={add}>{tx.form.save}</Btn>
          </div>
        </Sheet>
      )}

      {detail&&(
        <Sheet onClose={()=>setDetail(null)}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div><div style={{fontSize:17,fontWeight:700,color:th.text}}>{detail.title}</div>{detail.author&&<div style={{color:th.muted,fontSize:13,marginTop:2}}>{detail.author}</div>}</div>
            <button onClick={()=>remove(detail.id)} style={{background:"none",border:"none",color:ACCENT.notes,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>{tx.detail.del}</button>
          </div>
          <Field label={tx.form.status}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
              {statuses.map(s=>{const c=BOOK_COLORS[s]; return (
                <button key={s} onClick={()=>upd(detail.id,{status:s})} style={{padding:"9px 6px",borderRadius:11,border:`2px solid ${detail.status===s?c:th.border}`,background:detail.status===s?c+"22":"transparent",color:detail.status===s?c:th.muted,cursor:"pointer",fontSize:12,fontWeight:500,fontFamily:"inherit"}}>{tx.emojis[s]} {tx.statuses[s]}</button>
              );})}
            </div>
          </Field>
          <Field label={tx.form.rating}><Stars val={detail.rating||0} onChange={r=>upd(detail.id,{rating:r})} size={26}/></Field>
          <div style={{display:"flex",gap:8}}>
            <div style={{flex:1}}>
              <div style={{fontSize:11,color:th.muted,marginBottom:4}}>{tx.detail.start}</div>
              <Inp type="date" value={detail.startDate||""} onChange={e=>upd(detail.id,{startDate:e.target.value})}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:11,color:th.muted,marginBottom:4}}>{tx.detail.end}</div>
              <Inp type="date" value={detail.endDate||""} onChange={e=>upd(detail.id,{endDate:e.target.value})}/>
            </div>
          </div>
          <Field label={tx.detail.notes}><Txta value={detail.notes||""} placeholder={tx.detail.notesPh} onChange={e=>upd(detail.id,{notes:e.target.value})} style={{minHeight:100}}/></Field>
          <Btn color={ACCENT.books} style={{width:"100%"}} onClick={()=>setDetail(null)}>{tx.detail.close}</Btn>
        </Sheet>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCHEDULE TAB
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const TODAY = new Date().getDay();

function ScheduleTab({ data, onChange }) {
  const { t, th } = useCtx();
  const tx = t.schedule;
  const [day, setDay] = useState(TODAY);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title:"", time:"08:00", duration:60, days:[TODAY], color:ACCENT.books });

  const now = new Date();
  const dk = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  const save = (next) => { onChange(next); lsSet("schedule",next); };
  const isDone = b => b.completedDates?.includes(dk)||false;
  const toggle = id => save(data.map(b=>{
    if (b.id!==id) return b;
    const cd=b.completedDates||[];
    return {...b,completedDates:cd.includes(dk)?cd.filter(d=>d!==dk):[...cd,dk]};
  }));
  const remove = id => save(data.filter(b=>b.id!==id));
  const add = () => {
    if (!form.title.trim()||!form.days.length) return;
    save([...data,{...form,id:Date.now(),completedDates:[]}]);
    setForm({title:"",time:"08:00",duration:60,days:[TODAY],color:ACCENT.books});
    setShowAdd(false);
  };
  const toggleDay = d => setForm(f=>({...f,days:f.days.includes(d)?f.days.filter(x=>x!==d):[...f.days,d]}));

  const blocks = data.filter(b=>b.days.includes(day)).sort((a,b)=>a.time.localeCompare(b.time));
  const todayBlocks = data.filter(b=>b.days.includes(TODAY));
  const doneCount = todayBlocks.filter(isDone).length;
  const totalCount = todayBlocks.length;

  return (
    <div>
      {/* Today progress */}
      {totalCount>0&&(
        <Card style={{marginBottom:16,borderColor:ACCENT.schedule+"44",border:`1px solid ${ACCENT.schedule+"44"}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <span style={{fontSize:13,fontWeight:600,color:th.text}}>{tx.today}</span>
            <span style={{color:ACCENT.schedule,fontWeight:700,fontSize:13}}>{doneCount}/{totalCount}</span>
          </div>
          <div style={{background:th.input,borderRadius:6,height:7,overflow:"hidden"}}>
            <div style={{width:`${totalCount?(doneCount/totalCount)*100:0}%`,height:"100%",background:ACCENT.schedule,borderRadius:6,transition:"width .4s"}}/>
          </div>
          {doneCount===totalCount&&totalCount>0&&<div style={{fontSize:12,color:ACCENT.schedule,marginTop:7,textAlign:"center"}}>{tx.allDone}</div>}
        </Card>
      )}

      {/* Day selector */}
      <div style={{display:"flex",gap:4,marginBottom:14}}>
        {tx.days.map((d,i)=>(
          <button key={i} onClick={()=>setDay(i)} style={{flex:1,padding:"7px 0",borderRadius:10,border:`2px solid ${day===i?ACCENT.schedule:(i===TODAY?ACCENT.schedule+"44":th.border)}`,background:day===i?ACCENT.schedule+"22":"transparent",color:day===i?ACCENT.schedule:(i===TODAY?th.text:th.muted),cursor:"pointer",fontSize:11,fontWeight:day===i?700:400,fontFamily:"inherit"}}>
            <div>{d}</div>
            {i===TODAY&&<div style={{fontSize:6,color:ACCENT.schedule}}>●</div>}
          </button>
        ))}
        <Btn color={ACCENT.schedule} style={{padding:"7px 11px",fontSize:16,borderRadius:10}} onClick={()=>setShowAdd(true)}>+</Btn>
      </div>

      {blocks.length===0?<Empty text={tx.empty}/>:blocks.map(b=>{
        const done=isDone(b);
        return (
          <Card key={b.id} accent={done?ACCENT.books:b.color} style={{opacity:done?.68:1}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",gap:13,alignItems:"flex-start"}}>
                <span style={{fontFamily:"'SF Mono',monospace",fontWeight:700,fontSize:14,color:th.muted,minWidth:40,marginTop:1}}>{b.time}</span>
                <div>
                  <div style={{fontWeight:600,fontSize:14,color:th.text,textDecoration:done?"line-through":"none"}}>{b.title}</div>
                  <div style={{fontSize:11,color:th.muted}}>
                    {b.duration<60?`${b.duration} хв`:`${b.duration/60} год`}
                    {b.days.length>1&&` · ${b.days.map(d=>tx.days[d]).join(", ")}`}
                  </div>
                </div>
              </div>
              <div style={{display:"flex",gap:5}}>
                {day===TODAY&&(
                  <button onClick={()=>toggle(b.id)} style={{background:done?ACCENT.books+"22":th.input,border:`1.5px solid ${done?ACCENT.books:th.border}`,borderRadius:8,padding:"4px 11px",color:done?ACCENT.books:th.muted,cursor:"pointer",fontSize:14,fontWeight:700}}>
                    {done?"✓":"○"}
                  </button>
                )}
                <button onClick={()=>remove(b.id)} style={{background:"none",border:"none",color:th.muted,cursor:"pointer",fontSize:18,lineHeight:1}}>×</button>
              </div>
            </div>
          </Card>
        );
      })}

      {showAdd&&(
        <Sheet onClose={()=>setShowAdd(false)}>
          <div style={{fontSize:17,fontWeight:700,color:th.text}}>{tx.form.title}</div>
          <Field label={tx.form.name}><Inp value={form.title} autoFocus onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder={tx.form.namePh}/></Field>
          <div style={{display:"flex",gap:8}}>
            <div style={{flex:1}}><div style={{fontSize:11,color:th.muted,marginBottom:4}}>{tx.form.time}</div><Inp type="time" value={form.time} onChange={e=>setForm(f=>({...f,time:e.target.value}))}/></div>
            <div style={{flex:1}}><div style={{fontSize:11,color:th.muted,marginBottom:4}}>{tx.form.dur}</div><Inp type="number" min={5} max={480} step={5} value={form.duration} onChange={e=>setForm(f=>({...f,duration:+e.target.value||30}))}/></div>
          </div>
          <Field label={tx.form.days}>
            <div style={{display:"flex",gap:4}}>
              {tx.days.map((d,i)=>(
                <button key={i} onClick={()=>toggleDay(i)} style={{flex:1,padding:"7px 0",borderRadius:8,border:`2px solid ${form.days.includes(i)?ACCENT.schedule:th.border}`,background:form.days.includes(i)?ACCENT.schedule+"22":"transparent",color:form.days.includes(i)?ACCENT.schedule:th.muted,cursor:"pointer",fontSize:10,fontWeight:500,fontFamily:"inherit"}}>{d}</button>
              ))}
            </div>
          </Field>
          <Field label={tx.form.color}>
            <div style={{display:"flex",gap:9}}>
              {[ACCENT.books,ACCENT.clothes,ACCENT.notes,ACCENT.schedule,"#FF9F0A","#8E8EA0"].map(c=>(
                <button key={c} onClick={()=>setForm(f=>({...f,color:c}))} style={{width:28,height:28,borderRadius:"50%",background:c,border:`3px solid ${form.color===c?th.text:"transparent"}`,cursor:"pointer"}}/>
              ))}
            </div>
          </Field>
          <div style={{display:"flex",gap:8}}>
            <Btn ghost style={{flex:1}} onClick={()=>setShowAdd(false)}>{tx.form.cancel}</Btn>
            <Btn color={ACCENT.schedule} style={{flex:1}} onClick={add}>{tx.form.save}</Btn>
          </div>
        </Sheet>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SETTINGS TAB
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function SettingsTab({ lang, setLang, themeKey, setThemeKey, allData, clearAll }) {
  const { t, th } = useCtx();
  const tx = t.settings;
  const [exportDone, setExportDone] = useState(false);

  const doExport = () => {
    const blob = new Blob([JSON.stringify(allData,null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement("a"),{href:url,download:"myspace-backup.json"}).click();
    URL.revokeObjectURL(url); setExportDone(true); setTimeout(()=>setExportDone(false),3000);
  };

  const Section = ({title,children}) => (
    <div style={{marginBottom:24}}>
      <div style={{fontSize:11,color:th.muted,fontWeight:600,letterSpacing:.5,marginBottom:8,paddingLeft:4}}>{title.toUpperCase()}</div>
      <Card>{children}</Card>
    </div>
  );

  const Toggle2 = ({val,opts,onChange,color}) => (
    <div style={{display:"flex",gap:6,marginTop:8}}>
      {opts.map((o,i)=>(
        <button key={i} onClick={()=>onChange(i)} style={{flex:1,padding:"9px 6px",borderRadius:10,border:`2px solid ${val===i?color:th.border}`,background:val===i?color+"22":"transparent",color:val===i?color:th.muted,fontSize:13,fontWeight:val===i?600:400,cursor:"pointer",fontFamily:"inherit"}}>{o}</button>
      ))}
    </div>
  );

  return (
    <div>
      <Section title={tx.lang}>
        <div style={{fontSize:13,color:th.text}}>{tx.lang}</div>
        <Toggle2 val={lang==="uk"?0:1} opts={tx.langOpts} color={ACCENT.clothes} onChange={i=>{const l=i===0?"uk":"en"; setLang(l); lsSet("lang",l);}}/>
      </Section>

      <Section title={tx.theme}>
        <div style={{fontSize:13,color:th.text}}>{tx.theme}</div>
        <Toggle2 val={themeKey==="light"?0:1} opts={tx.themeOpts} color={ACCENT.schedule} onChange={i=>{const k=i===0?"light":"dark"; setThemeKey(k); lsSet("theme",k);}}/>
      </Section>

      <Section title={tx.data}>
        <Btn ghost style={{width:"100%",marginBottom:8,textAlign:"left"}} onClick={doExport}>
          {exportDone?tx.exportOk:tx.export}
        </Btn>
        <Btn ghost style={{width:"100%",color:ACCENT.notes,textAlign:"left"}} onClick={()=>window.confirm(tx.clearAsk)&&clearAll()}>
          {tx.clear}
        </Btn>
      </Section>

      <Section title={tx.deploy}>
        <div style={{fontSize:13,color:th.text,marginBottom:10,lineHeight:1.5}}>{tx.deployInfo||""}</div>
        {tx.deploySteps.map((s,i)=>(
          <div key={i} style={{fontFamily:"'SF Mono',monospace",fontSize:11,color:ACCENT.books,background:th.input,borderRadius:8,padding:"7px 10px",marginBottom:5}}>{s}</div>
        ))}
      </Section>

      <Section title={tx.about}>
        <div style={{fontSize:13,color:th.text,fontWeight:600,marginBottom:4}}>{tx.ver}</div>
        <div style={{fontSize:13,color:th.muted,lineHeight:1.6}}>{tx.desc}</div>
      </Section>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// APP ROOT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function App() {
  const [tab, setTab]           = useState("clothes");
  const [lang, setLang]         = useState(lsGet("lang")||"uk");
  const [themeKey, setThemeKey] = useState(lsGet("theme")||"light");
  const [clothes, setClothes]   = useState([]);
  const [notes, setNotes]       = useState([]);
  const [books, setBooks]       = useState([]);
  const [schedule, setSch]      = useState([]);
  const [ready, setReady]       = useState(false);

  useEffect(()=>{
    Promise.all([lsGet("clothes"),lsGet("notes"),lsGet("books"),lsGet("schedule")])
      .then(([c,n,b,s])=>{ if(c)setClothes(c); if(n)setNotes(n); if(b)setBooks(b); if(s)setSch(s); setReady(true); });
  },[]);

  const clearAll = () => {
    ["clothes","notes","books","schedule"].forEach(k=>localStorage.removeItem("sa_"+k));
    setClothes([]); setNotes([]); setBooks([]); setSch([]);
  };

  const t  = LANG[lang];
  const th = THEMES[themeKey];
  const ac = ACCENT[tab];
  const allData = { clothes, notes, books, schedule };

  const navItems = TABS.map(id=>({ id, emoji:EMOJI[id], label:t.tabs[id], color:ACCENT[id] }));

  return (
    <Ctx.Provider value={{ t, th, lang }}>
      <div style={{minHeight:"100vh",background:th.bg,color:th.text,fontFamily:"-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif",display:"flex",flexDirection:"column",maxWidth:480,margin:"0 auto",position:"relative"}}>

        {/* Signature: frosted glass header tinted per-tab */}
        <div style={{padding:"14px 18px 12px",background:`linear-gradient(180deg,${ac}12 0%,${th.nav} 100%)`,backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",position:"sticky",top:0,zIndex:10,borderBottom:`1px solid ${th.border}`,display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:22}}>{EMOJI[tab]}</span>
          <span style={{fontSize:17,fontWeight:700,color:ac,letterSpacing:"-0.3px"}}>{t.tabs[tab]}</span>
          <div style={{marginLeft:"auto",display:"flex",gap:6,alignItems:"center",fontSize:12,color:th.muted}}>
            {tab==="clothes"&&clothes.filter(c=>c.inLaundry).length>0&&<span style={{padding:"2px 9px",borderRadius:20,background:ACCENT.schedule+"22",color:ACCENT.schedule,fontWeight:600}}>{clothes.filter(c=>c.inLaundry).length} 🧺</span>}
            {tab==="books"&&books.filter(b=>b.status==="reading").length>0&&<span style={{color:ACCENT.books,fontWeight:600}}>{books.filter(b=>b.status==="reading").length} 📖</span>}
          </div>
        </div>

        {/* Content */}
        <div style={{flex:1,padding:"14px 14px 88px",overflowY:"auto"}}>
          {!ready
            ?<div style={{textAlign:"center",padding:"60px 0",color:th.muted}}>…</div>
            :<>
              {tab==="clothes"  &&<ClothesTab  data={clothes}  onChange={setClothes}/>}
              {tab==="notes"    &&<NotesTab    data={notes}    onChange={setNotes}/>}
              {tab==="books"    &&<BooksTab    data={books}    onChange={setBooks}/>}
              {tab==="schedule" &&<ScheduleTab data={schedule} onChange={setSch}/>}
              {tab==="settings" &&<SettingsTab lang={lang} setLang={setLang} themeKey={themeKey} setThemeKey={setThemeKey} allData={allData} clearAll={clearAll}/>}
            </>
          }
        </div>

        {/* Bottom nav */}
        <nav style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,display:"flex",background:th.nav,backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderTop:`1px solid ${th.border}`,zIndex:10,paddingBottom:"env(safe-area-inset-bottom,0px)"}}>
          {navItems.map(item=>(
            <button key={item.id} onClick={()=>setTab(item.id)} style={{flex:1,padding:"8px 4px 13px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,cursor:"pointer",border:"none",background:"none",color:tab===item.id?item.color:th.muted,fontFamily:"inherit",transition:"color .15s"}}>
              <span style={{fontSize:20,filter:tab===item.id?"none":"grayscale(0.3)"}}>{item.emoji}</span>
              <span style={{fontSize:10,fontWeight:tab===item.id?700:400,letterSpacing:tab===item.id?"-0.1px":"0"}}>{item.label}</span>
              {tab===item.id&&<div style={{width:4,height:4,borderRadius:"50%",background:item.color,marginTop:1}}/>}
            </button>
          ))}
        </nav>
      </div>
    </Ctx.Provider>
  );
}
