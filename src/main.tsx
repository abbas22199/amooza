import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, Bell, Menu, GraduationCap, Code2, Languages, Palette, BriefcaseBusiness, Star, Clock3, Users, ArrowLeft, Play, ChevronDown, BookOpen, CalendarDays, Award, LayoutDashboard, Heart, Sparkles, X } from "lucide-react";
import "./styles.css";

type Course = { id:number; title:string; category:string; teacher:string; duration:string; lessons:number; rating:string; price:string; color:string; icon:React.ReactNode; level:string; };
const courses:Course[] = [
 {id:1,title:"مکالمه انگلیسی از پایه تا پیشرفته",category:"زبان",teacher:"سارا محمدی",duration:"۸ هفته",lessons:32,rating:"۴.۹",price:"۸۹۰٬۰۰۰",color:"lavender",icon:<Languages size={23}/>,level:"مقدماتی"},
 {id:2,title:"برنامه‌نویسی پایتون کاربردی",category:"فناوری",teacher:"علی رضایی",duration:"۱۰ هفته",lessons:28,rating:"۴.۸",price:"۱٬۲۵۰٬۰۰۰",color:"mint",icon:<Code2 size={23}/>,level:"متوسط"},
 {id:3,title:"طراحی گرافیک با فتوشاپ",category:"هنر و طراحی",teacher:"نگار کریمی",duration:"۶ هفته",lessons:24,rating:"۴.۹",price:"۷۵۰٬۰۰۰",color:"peach",icon:<Palette size={23}/>,level:"مقدماتی"},
 {id:4,title:"اصول راه‌اندازی کسب‌وکار",category:"کسب‌وکار",teacher:"امیر حیدری",duration:"۵ هفته",lessons:18,rating:"۴.۷",price:"۹۹۰٬۰۰۰",color:"blue",icon:<BriefcaseBusiness size={23}/>,level:"همه سطوح"},
];
const categories=[{name:"همه دوره‌ها",icon:<BookOpen/>},{name:"زبان",icon:<Languages/>},{name:"فناوری",icon:<Code2/>},{name:"هنر و طراحی",icon:<Palette/>},{name:"کسب‌وکار",icon:<BriefcaseBusiness/>}];
function App(){
 const [active,setActive]=useState("همه دوره‌ها"); const [query,setQuery]=useState(""); const [saved,setSaved]=useState<number[]>([]); const [mobileOpen,setMobileOpen]=useState(false);
 const filtered=useMemo(()=>courses.filter(c=>(active==="همه دوره‌ها"||c.category===active)&&c.title.includes(query.trim())),[active,query]);
 return <div className="app-shell">
  <aside className={mobileOpen?"sidebar open":"sidebar"}>
   <div className="brand"><div className="brand-mark"><GraduationCap size={25}/></div><span>آموزا</span><small>AMOOZA</small><button className="close-menu" onClick={()=>setMobileOpen(false)}><X/></button></div>
   <div className="workspace"><span className="workspace-dot"/> فضای یادگیری من <ChevronDown size={15}/></div>
   <p className="nav-caption">منوی اصلی</p>
   <nav><a className="nav-link selected"><LayoutDashboard/> پیشخوان</a><a className="nav-link"><BookOpen/> دوره‌های من <span className="nav-count">۳</span></a><a className="nav-link"><CalendarDays/> کلاس‌های زنده</a><a className="nav-link"><Award/> گواهینامه‌ها</a></nav>
   <div className="sidebar-promo"><div className="promo-icon"><Sparkles/></div><b>یادگیریت رو جدی‌تر کن!</b><p>با برنامه شخصی، هر روز یک قدم جلوتر باش.</p><button>مشاهده برنامه‌ها <ArrowLeft size={15}/></button></div>
   <div className="profile"><div className="avatar">ع</div><div><b>علی احمدی</b><small>دانشجوی آموزا</small></div><ChevronDown size={16}/></div>
  </aside>
  {mobileOpen&&<div className="scrim" onClick={()=>setMobileOpen(false)}/>}
  <main className="main">
   <header className="topbar"><button className="mobile-menu" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="breadcrumb">پیشخوان <span>/</span> خانه</div><div className="top-actions"><button className="icon-button"><Bell/><i/></button><div className="top-avatar">ع</div></div></header>
   <div className="content">
    <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={15}/> مسیر رشد تو از اینجا شروع می‌شه</div><h1>سلام علی، آماده‌ی یادگیری هستی؟ <span>👋</span></h1><p>امروز فرصت خوبیه که یک مهارت تازه به توانایی‌هات اضافه کنی.</p></div><div className="date-chip"><CalendarDays size={17}/> چهارشنبه، ۱۰ دی ۱۴۰۵</div></section>
    <section className="hero"><div className="hero-copy"><span className="hero-tag">پیشنهاد ویژه آموزا</span><h2>مهارت‌های جدید،<br/>فرصت‌های بی‌نهایت.</h2><p>با دوره‌های کاربردی و مدرس‌های حرفه‌ای، آینده‌ای که می‌خوای رو بساز.</p><button className="hero-button" onClick={()=>document.getElementById("courses")?.scrollIntoView({behavior:"smooth"})}>شروع یادگیری <ArrowLeft size={17}/></button><div className="hero-dots"><i/><i/><i/></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="book-illustration"><BookOpen size={78}/><Sparkles className="spark spark-a"/><Star className="spark spark-b"/></div><div className="floating-card"><div className="float-icon"><Award/></div><div><b>یادگیری مستمر</b><small>هر روز بهتر از دیروز</small></div></div><div className="floating-bubble">✦</div></div></section>
    <section className="stats"><div className="stat"><div className="stat-icon violet"><BookOpen/></div><div><strong>۱۲</strong><span>دوره ثبت‌نام‌شده</span></div></div><div className="stat"><div className="stat-icon green"><Clock3/></div><div><strong>۲۴ <small>ساعت</small></strong><span>زمان یادگیری</span></div></div><div className="stat"><div className="stat-icon orange"><Award/></div><div><strong>۴</strong><span>گواهینامه دریافت‌شده</span></div></div><div className="stat"><div className="stat-icon blue"><Users/></div><div><strong>۸۵٪</strong><span>پیشرفت این ماه</span></div></div></section>
    <section className="section-head" id="courses"><div><span className="section-kicker">کتابخانه یادگیری</span><h2>دوره‌های پیشنهادی</h2><p>دوره‌ای رو انتخاب کن و مسیر پیشرفتت رو ادامه بده.</p></div><button className="text-link">مشاهده همه <ArrowLeft size={16}/></button></section>
    <div className="course-toolbar"><div className="filters">{categories.map(c=><button key={c.name} onClick={()=>setActive(c.name)} className={active===c.name?"filter active":"filter"}>{c.icon}{c.name}</button>)}</div><label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جست‌وجوی دوره..."/></label></div>
    <div className="course-grid">{filtered.map(c=><article className="course-card" key={c.id}><div className={"course-cover "+c.color}><div className="cover-icon">{c.icon}</div><span className="level">{c.level}</span><button className={saved.includes(c.id)?"save saved":"save"} onClick={()=>setSaved(s=>s.includes(c.id)?s.filter(x=>x!==c.id):[...s,c.id])}><Heart size={17} fill={saved.includes(c.id)?"currentColor":"none"}/></button><div className="cover-decoration"/></div><div className="course-body"><div className="course-meta"><span>{c.category}</span><span className="rating"><Star size={14} fill="currentColor"/>{c.rating}</span></div><h3>{c.title}</h3><div className="teacher"><div className="teacher-avatar">{c.teacher[0]}</div><span>{c.teacher}</span></div><div className="course-details"><span><Clock3/>{c.duration}</span><span><Play/>{c.lessons} درس</span></div><div className="course-footer"><div><small>هزینه دوره</small><b>{c.price} <small>تومان</small></b></div><button aria-label="مشاهده دوره"><ArrowLeft size={18}/></button></div></div></article>)}</div>
    {filtered.length===0&&<div className="empty">دوره‌ای با این مشخصات پیدا نشد.</div>}
    <section className="bottom-banner"><div className="bottom-icon"><GraduationCap size={28}/></div><div><b>یادگیری، یک سفره نه یک مقصد!</b><p>هر قدم کوچیک امروز، تو رو به هدف‌های بزرگ فردا نزدیک‌تر می‌کنه.</p></div><button>برنامه یادگیری من <ArrowLeft size={16}/></button></section>
    <footer>© ۱۴۰۵ آموزا · یادگیری برای همه، در همه‌جا.</footer>
   </div>
  </main>
 </div>
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><App/></React.StrictMode>);