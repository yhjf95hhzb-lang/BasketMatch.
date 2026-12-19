"use client";
import { useMemo, useState } from "react";
import { Activity, Bell, CalendarDays, ChevronRight, CircleUserRound, Clock3, MapPin, Menu, Plus, Search, Shield, Trophy, Users, X, Zap } from "lucide-react";

type Game = { id:number; title:string; date:string; time:string; place:string; level:string; needed:number; team:string; fee:string; };
const initialGames: Game[] = [
  {id:1,title:"Axşam basketbolu",date:"20 Dek",time:"19:30",place:"Baku Sport Hall",level:"Orta",needed:2,team:"Baku Hoopers",fee:"Ödənişsiz"},
  {id:2,title:"3x3 dostluq oyunu",date:"21 Dek",time:"18:00",place:"Dənizkənarı Bulvar",level:"Başlanğıc",needed:1,team:"Street Kings",fee:"5 AZN"},
  {id:3,title:"Rəqabətli 5x5",date:"22 Dek",time:"20:00",place:"Sərhədçi İdman Mərkəzi",level:"Yüksək",needed:3,team:"Caspian Wolves",fee:"Ödənişsiz"},
  {id:4,title:"Səhər məşqi və oyun",date:"23 Dek",time:"10:00",place:"Olympic Star",level:"Orta",needed:2,team:"North Side",fee:"3 AZN"}
];
const nav = ["Kəşf et","Oyun elanları","Komandalar","Oyunçular","Mükafatlar"];
export default function Home() {
  const [active,setActive] = useState("Kəşf et");
  const [games,setGames] = useState(initialGames);
  const [search,setSearch] = useState("");
  const [applied,setApplied] = useState<number[]>([]);
  const [showCreate,setShowCreate] = useState(false);
  const [showLogin,setShowLogin] = useState(false);
  const [mobile,setMobile] = useState(false);
  const [toast,setToast] = useState("");
  const [form,setForm] = useState({title:"",date:"",time:"",place:"",needed:"2",level:"Orta"});
  const filtered = useMemo(()=>games.filter(g => `${g.title} ${g.place} ${g.team}`.toLowerCase().includes(search.toLowerCase())),[games,search]);
  function notify(msg:string){setToast(msg);setTimeout(()=>setToast(""),2600)}
  function apply(id:number){if(applied.includes(id)) return; setApplied([...applied,id]);notify("Müraciətin demo olaraq göndərildi!")}
  function createGame(e:React.FormEvent){e.preventDefault(); if(!form.title||!form.date||!form.time||!form.place){notify("Zəhmət olmasa bütün xanaları doldur.");return;} setGames([{id:Date.now(),title:form.title,date:form.date,time:form.time,place:form.place,level:form.level,needed:Number(form.needed),team:"Sənin komandan",fee:"Ödənişsiz"},...games]);setShowCreate(false);setForm({title:"",date:"",time:"",place:"",needed:"2",level:"Orta"});setActive("Oyun elanları");notify("Elan demo olaraq yaradıldı!")}
  return <main className="shell">
    <aside className={`sidebar ${mobile?"open":""}`}>
      <div className="brand"><div className="brandIcon"><Activity size={22}/></div><span>Basket<span className="orange">Match</span></span><button className="closeNav" onClick={()=>setMobile(false)}><X/></button></div>
      <div className="navLabel">MENYU</div>
      {nav.map((n,i)=><button key={n} className={`navItem ${active===n?"selected":""}`} onClick={()=>{setActive(n);setMobile(false)}}><span className="navIcon">{[<Search/>,<CalendarDays/>,<Users/>,<CircleUserRound/>,<Trophy/>][i]}</span>{n}{n==="Oyun elanları"&&<span className="navCount">{games.length}</span>}</button>)}
      <div className="sideBottom"><div className="proCard"><div className="proIcon"><Zap size={18}/></div><b>Oyunun növbəti səviyyəsi</b><p>Komandanı qur, meydançaya çıx!</p><button onClick={()=>notify("Bonuslar bölməsi demo rejimindədir.")}>Kəşf et <ChevronRight size={14}/></button></div><button className="adminLink" onClick={()=>setActive("Admin paneli")}><Shield size={17}/> Admin paneli</button></div>
    </aside>
    <section className="main">
      <header className="topbar"><button className="hamb" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">Səhifə <span>/</span> <b>{active}</b></div><div className="topActions"><button className="iconBtn" onClick={()=>notify("Yeni bildiriş yoxdur.")}><Bell size={19}/><i/></button><button className="profileMini" onClick={()=>setShowLogin(true)}><div className="avatar">AK</div><span><b>Anonim oyunçu</b><small>Oyunçu hesabı</small></span><ChevronRight size={15}/></button></div></header>
      <div className="content">
        <section className="hero"><div className="heroText"><div className="eyebrow"><span/> BASKETBOL İCması</div><h1>Komandanı tap.<br/><em>Oyuna qoşul.</em></h1><p>Basketbol həvəskarları ilə tanış ol, komanda qur və növbəti oyununun bir parçası ol.</p><div className="heroBtns"><button className="primary" onClick={()=>setActive("Oyun elanları")}>Oyunları kəşf et <ChevronRight size={17}/></button><button className="secondary" onClick={()=>setShowCreate(true)}><Plus size={17}/> Elan yarat</button></div></div><div className="heroArt"><div className="orb orb1"/><div className="orb orb2"/><div className="ball">🏀</div><div className="artTag tagOne"><Users size={15}/> <b>120+</b><small>oyunçu</small></div><div className="artTag tagTwo"><Zap size={15}/> <b>Aktiv oyunlar</b></div></div></section>
        <div className="stats"><Stat icon={<CalendarDays/>} value={String(games.length+28)} label="Aktiv oyun elanı"/><Stat icon={<Users/>} value="1,240" label="Qeydiyyatlı oyunçu"/><Stat icon={<Trophy/>} value="86" label="Komanda"/><Stat icon={<Activity/>} value="94%" label="Aktivlik göstəricisi"/></div>
        <div className="sectionHead"><div><div className="eyebrow muted">MEYDANÇADA NƏ VAR?</div><h2>{active==="Kəşf et"?"Yaxınlaşan oyunlar":active}</h2><p>Sənə uyğun oyunu seç və heyətə qoşul.</p></div><button className="textButton" onClick={()=>setActive("Oyun elanları")}>Hamısına bax <ChevronRight size={16}/></button></div>
        {(active==="Kəşf et"||active==="Oyun elanları") ? <>
          <div className="searchRow"><div className="searchBox"><Search size={18}/><input placeholder="Oyun, məkan və ya komanda axtar..." value={search} onChange={e=>setSearch(e.target.value)}/></div><button className="filterBtn" onClick={()=>notify("Filtrlər növbəti versiyada aktiv olacaq.")}>Filtrlər <span>☷</span></button></div>
          <div className="gameGrid">{filtered.map(g=><article className="gameCard" key={g.id}><div className="cardTop"><span className="level">{g.level}</span><span className="fee">{g.fee}</span></div><h3>{g.title}</h3><div className="teamName"><div className="teamLogo">{g.team.slice(0,1)}</div><b>{g.team}</b><span>· Komanda</span></div><div className="gameMeta"><div><CalendarDays/>{g.date} · {g.time}</div><div><MapPin/>{g.place}</div></div><div className="cardFoot"><div className="spots"><Users size={16}/><b>{g.needed} yer</b><span> boşdur</span></div><button className={applied.includes(g.id)?"applied":"applyBtn"} onClick={()=>apply(g.id)}>{applied.includes(g.id)?"Göndərildi":"Müraciət et"} {!applied.includes(g.id)&&<ChevronRight size={15}/>}</button></div></article>)}
          {!filtered.length&&<div className="empty">Axtarışa uyğun oyun tapılmadı.</div>}</div>
        </> : <GenericSection active={active} notify={notify}/>}
        <footer>© 2026 BasketMatch <span>Basketbol birləşdirir.</span><span className="demoTag">DEMO VERSİYA</span></footer>
      </div>
    </section>
    {showCreate&&<div className="overlay" onClick={()=>setShowCreate(false)}><form className="modal" onSubmit={createGame} onClick={e=>e.stopPropagation()}><button type="button" className="modalClose" onClick={()=>setShowCreate(false)}><X/></button><div className="eyebrow muted">YENİ ELAN</div><h2>Oyun elanı yarat</h2><p>Komandan üçün oyunçu axtar.</p><label>Oyun adı<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Məs. Axşam basketbolu"/></label><div className="twoFields"><label>Tarix<input type="text" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} placeholder="24 Dek"/></label><label>Saat<input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></label></div><label>Məkan<input value={form.place} onChange={e=>setForm({...form,place:e.target.value})} placeholder="İdman zalı / meydança"/></label><div className="twoFields"><label>Lazım olan oyunçu<select value={form.needed} onChange={e=>setForm({...form,needed:e.target.value})}><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label><label>Səviyyə<select value={form.level} onChange={e=>setForm({...form,level:e.target.value})}><option>Başlanğıc</option><option>Orta</option><option>Yüksək</option></select></label></div><button className="primary full" type="submit">Elanı yayımla <ChevronRight size={17}/></button></form></div>}
    {showLogin&&<div className="overlay" onClick={()=>setShowLogin(false)}><div className="modal loginModal" onClick={e=>e.stopPropagation()}><button className="modalClose" onClick={()=>setShowLogin(false)}><X/></button><div className="avatar big">AK</div><h2>BasketMatch hesabı</h2><p>Bu, giriş funksiyası olmayan demo profildir.</p><button className="primary full" onClick={()=>setShowLogin(false)}>Bağla</button></div></div>}
    {toast&&<div className="toast">{toast}</div>}
  </main>
}
function Stat({icon,value,label}:{icon:React.ReactNode,value:string,label:string}){return <div className="stat"><div className="statIcon">{icon}</div><div><b>{value}</b><small>{label}</small></div></div>}
function GenericSection({active,notify}:{active:string,notify:(s:string)=>void}){
 const data = active==="Komandalar" ? [["Baku Hoopers","Bakı · 12 oyunçu","🏀"],["Caspian Wolves","Bakı · 9 oyunçu","🐺"],["Street Kings","Sumqayıt · 7 oyunçu","👑"]] : active==="Oyunçular" ? [["Murad Əliyev","Guard · Orta səviyyə","MA"],["Orxan Məmmədov","Forward · Yüksək səviyyə","OM"],["Elvin Həsənli","Center · Orta səviyyə","EH"]] : active==="Mükafatlar" ? [["Aktiv oyunçu","10 oyunda iştirak et","🏆"],["Komanda ruhu","3 fərqli komandada oyna","🔥"],["Dəvət bonusu","Dostunu BasketMatch-ə dəvət et","🎁"]] : [["İcmal","Demo idarəetmə paneli","📊"],["Elanların moderasiyası","Nümunə elanlar və müraciətlər","🛡️"],["İstifadəçilər","Demo istifadəçi siyahısı","👥"]];
 return <div className="genericGrid">{data.map((d,i)=><div className="genericCard" key={d[0]}><div className="genericIcon">{d[2]}</div><div><h3>{d[0]}</h3><p>{d[1]}</p></div><button onClick={()=>notify("Bu funksiya demo rejimindədir.")}>Bax <ChevronRight size={15}/></button></div>)}</div>
}
