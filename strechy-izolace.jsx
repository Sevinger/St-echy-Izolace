import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, ChevronDown, Home, Layers, Wrench, Shield, Sun, ArrowRight, ArrowUpRight } from "lucide-react";

/* ─── Tokens ──────────────────────────────────────────────────────────────── */
const C = {
  bg:   "#080808", bg1: "#0f0f0f", bg2: "#161616", bg3: "#202020",
  br:   "rgba(255,255,255,0.07)", br2: "rgba(255,255,255,0.13)",
  t:    "#EFEFEF", t2: "rgba(239,239,239,0.52)", t3: "rgba(239,239,239,0.24)",
  s:    "#A0A0A0", s2: "#D0D0D0", s3: "#606060",
};

const VIDEO = "https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4";

const NAV = [
  { l: "Služby",       h: "#sluzby"       },
  { l: "Specializace", h: "#specializace"  },
  { l: "Detaily",      h: "#technicke"     },
  { l: "Kontakt",      h: "#kontakt"       },
];

const SERVICES = [
  { Icon: Home,   t: "Šikmé střechy",    d: "Kompletní realizace od tesařských prací po finální pokrytí. Tradiční i moderní materiály." },
  { Icon: Layers, t: "Ploché střechy",   d: "Hydroizolace, zateplování a revitalizace. Spolehlivé řešení pro průmyslové i rezidenční stavby." },
  { Icon: Wrench, t: "Klempířské práce", d: "Oplechování říms, žlaby, svody — veškeré detaily pro bezchybné odvodnění střechy." },
  { Icon: Shield, t: "Sanace krovů",     d: "Diagnostika, oprava a ošetření krovů. Výměna prvků, statické posílení, impregnace dřeva." },
];

const fUp = (d = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay: d, ease: [0.16, 1, 0.3, 1] },
});

/* ─── Tiny components ─────────────────────────────────────────────────────── */
const Lbl = ({ c, children }) => (
  <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"0.6rem", letterSpacing:"0.38em",
    textTransform:"uppercase", color: c || C.s3, fontWeight:500, margin:"0 0 1rem" }}>
    {children}
  </p>
);

const HR = ({ w = "36px", my = "1.4rem", mx = "0", op = 1 }) => (
  <div style={{ width: w, height:"1px", background: C.s, margin:`${my} ${mx}`, opacity: op }} />
);

function DCard({ children, style = {} }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ background: h ? C.bg2 : C.bg1, border:`1px solid ${h ? C.br2 : C.br}`,
        borderRadius:"10px", transition:"all 0.28s ease", transform: h ? "translateY(-3px)" : "none", ...style }}>
      {children}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════════════
   APP
═════════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [nav, setNav]   = useState(false);
  const { scrollY }     = useScroll();
  const heroY           = useTransform(scrollY, [0, 800], [0, 160]);
  const heroOp          = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const fn = () => setNav(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive:true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* ── Global CSS ───────────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,200;0,300;0,400;0,600;1,200;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{margin:0;background:${C.bg};color:${C.t};font-family:'Jost',sans-serif;-webkit-font-smoothing:antialiased}
        ::selection{background:#fff;color:#000}
        a{text-decoration:none;color:inherit}
        .D{font-family:'Cormorant Garamond',serif}
        .J{font-family:'Jost',sans-serif}

        /* Film grain overlay */
        .grain::after{
          content:'';position:fixed;inset:0;z-index:9999;pointer-events:none;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          opacity:0.032;
        }

        @keyframes cue{0%,100%{transform:translateY(0) translateX(-50%)}50%{transform:translateY(8px) translateX(-50%)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}

        /* Letterbox bars */
        .lbox::before,.lbox::after{content:'';position:absolute;left:0;right:0;height:clamp(32px,4vh,52px);background:#000;z-index:8;pointer-events:none}
        .lbox::before{top:0}
        .lbox::after{bottom:0}

        @media(max-width:768px){
          .smHide{display:none!important}
          .sm1{grid-template-columns:1fr!important;gap:1rem!important}
          .sm2{grid-template-columns:1fr 1fr!important;gap:0.9rem!important}
          .smP{padding:5rem 1.4rem!important}
          .smH{font-size:clamp(3.2rem,14vw,5rem)!important;line-height:0.92!important}
          .smPH{padding:0 1.2rem!important}
        }
      `}</style>

      <div className="grain">

      {/* ── Nav ─────────────────────────────────────────────────────── */}
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:400,
        padding:"0 3rem",height:"64px",
        display:"flex",alignItems:"center",justifyContent:"space-between",
        transition:"background 0.4s, border-color 0.4s",
        background: nav ? "rgba(8,8,8,0.94)" : "transparent",
        backdropFilter: nav ? "blur(18px)" : "none",
        borderBottom:`1px solid ${nav ? C.br : "transparent"}`,
      }}>
        <div className="D" style={{fontSize:"1rem",fontWeight:400,letterSpacing:"0.05em",color:C.t,lineHeight:1.2}}>
          <span style={{fontWeight:600,color:C.s2}}>S&amp;I</span>
          {"  "}
          <span style={{fontWeight:300,color:C.t2}}>Přemysl Nečas</span>
        </div>
        <div className="smHide" style={{display:"flex",alignItems:"center",gap:"2.4rem"}}>
          {NAV.map(({l,h})=>(
            <a key={h} href={h} className="J" style={{fontSize:"0.68rem",fontWeight:500,letterSpacing:"0.14em",textTransform:"uppercase",color:C.t2,transition:"color 0.2s"}}
              onMouseEnter={e=>e.target.style.color=C.t}
              onMouseLeave={e=>e.target.style.color=C.t2}
            >{l}</a>
          ))}
          <a href="#kontakt" className="J" style={{
            padding:"0.55rem 1.5rem",border:`1px solid ${C.br2}`,borderRadius:"3px",
            fontSize:"0.66rem",fontWeight:500,letterSpacing:"0.14em",textTransform:"uppercase",
            color:C.s2,transition:"all 0.22s",
          }}
            onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.08)";e.currentTarget.style.borderColor=C.s}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor=C.br2}}
          >Kontakt</a>
        </div>
      </nav>

      {/* ══════════════════════════════════════════════════════════════
          HERO — Full-screen cinematic video
      ══════════════════════════════════════════════════════════════ */}
      <section className="lbox" style={{
        position:"relative", width:"100%", height:"100vh",
        overflow:"hidden", display:"flex", alignItems:"flex-end",
        background:"#020202",
      }}>

        {/* VIDEO — always visible, no opacity gate */}
        <video
          autoPlay loop muted playsInline
          style={{
            position:"absolute",inset:0,width:"100%",height:"100%",
            objectFit:"cover",zIndex:1,
          }}
        >
          <source src={VIDEO} type="video/mp4" />
        </video>

        {/* Layered cinematic overlays */}
        {/* Base dark */}
        <div style={{position:"absolute",inset:0,zIndex:2,background:"rgba(0,0,0,0.38)"}} />
        {/* Strong bottom-left vignette */}
        <div style={{position:"absolute",inset:0,zIndex:3,
          background:"linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 28%, rgba(0,0,0,0.10) 60%, transparent 100%)"}} />
        {/* Left vignette */}
        <div style={{position:"absolute",inset:0,zIndex:3,
          background:"linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.28) 50%, transparent 80%)"}} />
        {/* Top nav fade */}
        <div style={{position:"absolute",top:0,left:0,right:0,height:"220px",zIndex:3,
          background:"linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%)"}} />

        {/* Content — bottom-left cinematic layout */}
        <motion.div style={{y:heroY, opacity:heroOp}}
          className="smPH"
          initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.1}}
          /* just ensures it's visible, real anim below */
        >
          <div style={{
            position:"relative",zIndex:10,
            padding:"0 4rem 5.5rem",
            maxWidth:"820px",
          }}>

            {/* Top eyebrow */}
            <motion.div
              initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}}
              transition={{duration:0.8,delay:0.2}}
              style={{display:"flex",alignItems:"center",gap:"1.2rem",marginBottom:"2.2rem"}}
            >
              <div style={{width:"28px",height:"1px",background:C.s,opacity:0.7}} />
              <span className="J" style={{fontSize:"0.6rem",letterSpacing:"0.38em",textTransform:"uppercase",color:"rgba(180,180,180,0.7)",fontWeight:500}}>
                Šumperk &amp; okolí · Est. 2000
              </span>
            </motion.div>

            {/* Main title */}
            <div style={{overflow:"hidden",marginBottom:"0.2rem"}}>
              <motion.h1
                className="D smH"
                initial={{y:"100%"}} animate={{y:0}}
                transition={{duration:1.0,delay:0.35,ease:[0.16,1,0.3,1]}}
                style={{fontSize:"clamp(4rem,9vw,8.5rem)",fontWeight:200,color:"#fff",
                  lineHeight:0.88,margin:0,letterSpacing:"-0.02em"}}
              >STŘECHY</motion.h1>
            </div>

            <div style={{overflow:"hidden",marginBottom:"0.2rem"}}>
              <motion.h1
                className="D smH"
                initial={{y:"100%"}} animate={{y:0}}
                transition={{duration:1.0,delay:0.42,ease:[0.16,1,0.3,1]}}
                style={{fontSize:"clamp(4rem,9vw,8.5rem)",fontWeight:200,color:C.s2,
                  lineHeight:0.88,margin:0,letterSpacing:"-0.02em",fontStyle:"italic"}}
              >&amp; Izolace</motion.h1>
            </div>

            {/* Thin rule */}
            <motion.div
              initial={{scaleX:0,originX:0}} animate={{scaleX:1}}
              transition={{duration:0.9,delay:0.7}}
              style={{width:"100%",maxWidth:"380px",height:"1px",background:`linear-gradient(to right, ${C.s}, transparent)`,margin:"2rem 0"}}
            />

            {/* Sub + author */}
            <motion.div
              initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
              transition={{duration:0.8,delay:0.78}}
              style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:"2rem",marginBottom:"3rem"}}
            >
              <p className="J" style={{fontSize:"0.92rem",color:"rgba(220,220,220,0.62)",lineHeight:1.85,
                maxWidth:"380px",margin:0,fontWeight:300}}>
                Kompletní realizace střech — od prvního hřebu po poslední bridlici.
                Tradiční řemeslo, moderní preciznost.
              </p>
              <div style={{textAlign:"right",flexShrink:0}}>
                <p className="D" style={{fontSize:"1.5rem",fontStyle:"italic",fontWeight:300,
                  color:"rgba(200,200,200,0.5)",margin:0,lineHeight:1.2}}>Přemysl Nečas</p>
                <p className="J" style={{fontSize:"0.6rem",letterSpacing:"0.2em",
                  color:"rgba(140,140,140,0.45)",margin:"0.3rem 0 0",textTransform:"uppercase"}}>Mistr pokrývač</p>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}
              transition={{duration:0.7,delay:0.92}}
              style={{display:"flex",alignItems:"center",gap:"1.2rem",flexWrap:"wrap"}}
            >
              <a href="#kontakt" className="J" style={{
                display:"inline-flex",alignItems:"center",gap:"0.55rem",
                padding:"1rem 2.4rem",
                background:"#fff",color:"#0a0a0a",
                fontSize:"0.7rem",fontWeight:600,letterSpacing:"0.16em",textTransform:"uppercase",
                borderRadius:"2px",transition:"all 0.25s",
              }}
                onMouseEnter={e=>{e.currentTarget.style.background=C.s2;e.currentTarget.style.transform="translateY(-2px)"}}
                onMouseLeave={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.transform=""}}
              >Poptávka zdarma <ArrowRight size={12}/></a>

              <a href="#sluzby" className="J" style={{
                display:"inline-flex",alignItems:"center",gap:"0.55rem",
                padding:"1rem 2rem",
                background:"transparent",color:"rgba(220,220,220,0.7)",
                fontSize:"0.7rem",fontWeight:400,letterSpacing:"0.14em",textTransform:"uppercase",
                borderRadius:"2px",border:"1px solid rgba(255,255,255,0.22)",
                transition:"all 0.25s",
              }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.5)";e.currentTarget.style.color="#fff"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.22)";e.currentTarget.style.color="rgba(220,220,220,0.7)"}}
              >Naše služby</a>

              {/* Phone pill */}
              <a href="tel:737012244" className="J" style={{
                display:"inline-flex",alignItems:"center",gap:"0.5rem",
                marginLeft:"auto",
                fontSize:"0.82rem",fontWeight:400,color:"rgba(180,180,180,0.55)",
                transition:"color 0.2s",
              }}
                onMouseEnter={e=>e.currentTarget.style.color="#fff"}
                onMouseLeave={e=>e.currentTarget.style.color="rgba(180,180,180,0.55)"}
              >
                <Phone size={13} strokeWidth={1.5}/>
                737 012 244
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <div style={{position:"absolute",bottom:"calc(4vh + 14px)",left:"50%",zIndex:10,
          display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem",
          color:"rgba(255,255,255,0.22)",animation:"fadeIn 1s 1.8s both"}}>
          <ChevronDown size={14} style={{animation:"cue 2.2s ease-in-out infinite"}}/>
        </div>

        {/* Bottom timestamp / counter decorative */}
        <div className="smHide" style={{position:"absolute",bottom:"calc(4vh + 10px)",right:"3.5rem",zIndex:10,
          display:"flex",alignItems:"center",gap:"1.2rem"}}>
          <span className="J" style={{fontSize:"0.55rem",letterSpacing:"0.22em",color:"rgba(255,255,255,0.2)",textTransform:"uppercase"}}>
            Šumperk · CZ
          </span>
          <div style={{width:"1px",height:"14px",background:"rgba(255,255,255,0.15)"}}/>
          <span className="J" style={{fontSize:"0.55rem",letterSpacing:"0.18em",color:"rgba(255,255,255,0.2)"}}>
            737 012 244
          </span>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 2 — Služby
      ══════════════════════════════════════════════════════════════ */}
      <section id="sluzby" className="smP" style={{padding:"8rem 4rem",background:C.bg}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>

          <motion.div {...fUp()} style={{marginBottom:"4.5rem"}}>
            <Lbl>Co nabízíme</Lbl>
            <h2 className="D" style={{fontSize:"clamp(2.4rem,4vw,3.6rem)",fontWeight:300,color:C.t,margin:"0 0 1.2rem",lineHeight:1.05}}>
              Kompletní realizace střech
            </h2>
            <HR />
            <p className="J" style={{fontSize:"0.9rem",color:C.t2,maxWidth:"500px",margin:0,lineHeight:1.9}}>
              Od tesařských a pokrývačských prací po klempířské detaily —
              vše zajistíme pod jednou střechou, od A do Z.
            </p>
          </motion.div>

          {/* 4 service cards */}
          <div className="sm2" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1px",background:C.br}}>
            {SERVICES.map(({Icon,t,d},i)=>(
              <motion.div key={t} {...fUp(i*0.07)}>
                <div style={{background:C.bg,padding:"2.4rem 2rem",height:"100%",transition:"background 0.25s"}}
                  onMouseEnter={e=>e.currentTarget.style.background=C.bg1}
                  onMouseLeave={e=>e.currentTarget.style.background=C.bg}
                >
                  <div style={{marginBottom:"1.4rem",paddingBottom:"1.4rem",borderBottom:`1px solid ${C.br}`}}>
                    <Icon size={18} strokeWidth={1.3} style={{color:C.s}}/>
                  </div>
                  <h3 className="D" style={{fontSize:"1.25rem",fontWeight:600,color:C.t,margin:"0 0 0.75rem"}}>{t}</h3>
                  <p className="J" style={{fontSize:"0.82rem",color:C.t2,lineHeight:1.85,margin:"0 0 1.5rem"}}>{d}</p>
                  <a href="#kontakt" className="J" style={{display:"inline-flex",alignItems:"center",gap:"0.35rem",fontSize:"0.65rem",letterSpacing:"0.12em",textTransform:"uppercase",color:C.s3,transition:"color 0.2s"}}
                    onMouseEnter={e=>e.currentTarget.style.color=C.s2}
                    onMouseLeave={e=>e.currentTarget.style.color=C.s3}
                  >Detail <ArrowRight size={11}/></a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div {...fUp(0.18)} style={{
            marginTop:"1px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1px",background:C.br,
          }}>
            {[["20+","let zkušeností"],["500+","realizovaných střech"],["100%","záruka kvality"]].map(([n,l])=>(
              <div key={l} style={{background:C.bg1,padding:"2.4rem",textAlign:"center"}}>
                <div className="D" style={{fontSize:"3rem",fontWeight:300,color:C.s2,lineHeight:1}}>{n}</div>
                <div className="J" style={{fontSize:"0.62rem",color:C.t3,letterSpacing:"0.18em",textTransform:"uppercase",marginTop:"0.55rem"}}>{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 3 — Specializace
      ══════════════════════════════════════════════════════════════ */}
      <section id="specializace" className="smP" style={{padding:"8rem 4rem",background:C.bg1}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>

          <motion.div {...fUp()} style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6rem",alignItems:"start"}}
            className="sm1">

            {/* Left */}
            <div>
              <Lbl>Naše specializace</Lbl>
              <h2 className="D" style={{fontSize:"clamp(2.4rem,4.5vw,4rem)",fontWeight:300,color:C.t,margin:"0 0 0.2rem",lineHeight:1.0}}>
                Přírodní
              </h2>
              <h2 className="D" style={{fontSize:"clamp(2.4rem,4.5vw,4rem)",fontWeight:200,fontStyle:"italic",color:C.s,margin:"0 0 2rem",lineHeight:1.0}}>
                Břidlice
              </h2>
              <HR my="2rem" />
              <p className="J" style={{fontSize:"0.9rem",color:C.t2,lineHeight:1.95,margin:"0 0 2.2rem"}}>
                Přírodní břidlice je materiál výjimečné trvanlivosti a estetiky.
                Specializujeme se na náročné detaily vyžadující skutečnou
                řemeslnou zručnost — od vykrývaných úžlabí po tvarové prvky volských ok.
              </p>
              <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
                {["Vykrývaná úžlabí","Volská oka (oeil-de-boeuf)","Tradiční a moderní pokládka","Individuální vzory a tvarové detaily","Opravy a doplnění stávající břidlice"].map(item=>(
                  <div key={item} style={{display:"flex",alignItems:"center",gap:"1.1rem",paddingBottom:"1rem",borderBottom:`1px solid ${C.br}`}}>
                    <div style={{width:"4px",height:"4px",borderRadius:"50%",background:C.s,flexShrink:0}}/>
                    <span className="J" style={{fontSize:"0.86rem",color:C.t2}}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div style={{display:"flex",flexDirection:"column",gap:"1px",background:C.br}}>
              {/* Quote */}
              <div style={{background:C.bg2,padding:"2.8rem"}}>
                <div style={{width:"24px",height:"1px",background:C.s3,marginBottom:"1.6rem"}}/>
                <blockquote className="D" style={{fontSize:"clamp(1.4rem,2.2vw,1.8rem)",fontStyle:"italic",fontWeight:300,color:C.t,lineHeight:1.5,margin:"0 0 1.4rem"}}>
                  „Každá střecha je jiná.<br/>Každá zaslouží péči."
                </blockquote>
                <p className="J" style={{fontSize:"0.68rem",color:C.t3,letterSpacing:"0.1em",margin:0}}>— Přemysl Nečas, Mistr pokrývač</p>
              </div>
              {/* Skills 2×2 */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1px",background:C.br}}>
                {[["Tesaři","Krovy, vazníky, dřevo"],["Pokrývači","Tašky, bridlice, plech"],["Klempíři","Žlaby, oplechování"],["Sanace","Opravy, impregnace"]].map(([n,d])=>(
                  <div key={n} style={{background:C.bg2,padding:"1.6rem"}}>
                    <div className="J" style={{fontSize:"0.72rem",fontWeight:600,color:C.s,marginBottom:"0.35rem"}}>{n}</div>
                    <div className="J" style={{fontSize:"0.75rem",color:C.t3,lineHeight:1.6}}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 4 — Technické detaily
      ══════════════════════════════════════════════════════════════ */}
      <section id="technicke" className="smP" style={{padding:"8rem 4rem",background:C.bg}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>

          <motion.div {...fUp()} style={{marginBottom:"4.5rem"}}>
            <Lbl>Specializované práce</Lbl>
            <h2 className="D" style={{fontSize:"clamp(2.4rem,4vw,3.6rem)",fontWeight:300,color:C.t,margin:"0 0 1.2rem",lineHeight:1.05}}>
              Technické detaily
            </h2>
            <HR />
          </motion.div>

          <div className="sm1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1px",background:C.br,marginBottom:"1px"}}>
            {[
              { Icon:Layers, t:"Zateplování plochých střech", sub:"Certifikované systémy · garantovaná životnost",
                items:["Tepelná izolace EPS / PIR / XPS","Hydroizolační souvrství — fólie, asfaltové pásy","Zelené střechy a pochozí terasy","Revitalizace a komplexní opravy"] },
              { Icon:Sun,    t:"Montáž střešních oken",       sub:"Montáž bez kompromisů · odvodnění v ceně",
                items:["Střešní okna Velux, Fakro a další","Zasklení zimních zahrad a světlíků","Světlovody a klapky pro odvětrání","Precizní oplechování a těsnění"] },
            ].map(({Icon,t,sub,items},i)=>(
              <motion.div key={t} {...fUp(i*0.09)}>
                <div style={{background:C.bg,padding:"3rem",height:"100%",transition:"background 0.25s"}}
                  onMouseEnter={e=>e.currentTarget.style.background=C.bg1}
                  onMouseLeave={e=>e.currentTarget.style.background=C.bg}
                >
                  <div style={{display:"flex",alignItems:"flex-start",gap:"1.2rem",marginBottom:"2.2rem"}}>
                    <div style={{width:"46px",height:"46px",borderRadius:"6px",background:C.bg2,border:`1px solid ${C.br}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <Icon size={18} strokeWidth={1.3} style={{color:C.s}}/>
                    </div>
                    <div>
                      <h3 className="D" style={{fontSize:"1.45rem",fontWeight:600,color:C.t,margin:"0 0 0.2rem"}}>{t}</h3>
                      <p className="J" style={{fontSize:"0.6rem",color:C.s3,letterSpacing:"0.12em",textTransform:"uppercase",margin:0}}>{sub}</p>
                    </div>
                  </div>
                  {items.map(item=>(
                    <div key={item} style={{display:"flex",alignItems:"flex-start",gap:"1rem",marginBottom:"0.9rem"}}>
                      <div style={{width:"4px",height:"4px",borderRadius:"50%",background:C.s,flexShrink:0,marginTop:"0.52rem"}}/>
                      <span className="J" style={{fontSize:"0.85rem",color:C.t2,lineHeight:1.75}}>{item}</span>
                    </div>
                  ))}
                  <div style={{marginTop:"2rem",paddingTop:"1.6rem",borderTop:`1px solid ${C.br}`}}>
                    <a href="#kontakt" className="J" style={{display:"inline-flex",alignItems:"center",gap:"0.4rem",fontSize:"0.68rem",letterSpacing:"0.12em",textTransform:"uppercase",color:C.s3,transition:"color 0.2s"}}
                      onMouseEnter={e=>e.currentTarget.style.color=C.s2}
                      onMouseLeave={e=>e.currentTarget.style.color=C.s3}
                    >Nezávazná poptávka <ArrowRight size={11}/></a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Process */}
          <motion.div {...fUp(0.14)}>
            <div style={{background:C.bg1,display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1px",background:C.br}}>
              {[["01","Poptávka","Zavolejte nebo napište — odpovíme do 24 h."],["02","Prohlídka","Bezplatně přijedeme a zkontrolujeme střechu."],["03","Nabídka","Připravíme přesnou cenovou kalkulaci."],["04","Realizace","Odvedeme práci rychle, čistě a s garancí."]].map(([n,t,d])=>(
                <div key={n} style={{background:C.bg1,padding:"2.4rem 2rem"}}>
                  <div className="D" style={{fontSize:"2.5rem",fontWeight:200,color:C.br2,lineHeight:1,marginBottom:"0.7rem"}}>{n}</div>
                  <div className="J" style={{fontSize:"0.85rem",fontWeight:600,color:C.t,marginBottom:"0.45rem"}}>{t}</div>
                  <div className="J" style={{fontSize:"0.78rem",color:C.t3,lineHeight:1.75}}>{d}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          KONTAKT
      ══════════════════════════════════════════════════════════════ */}
      <section id="kontakt" className="smP" style={{padding:"8rem 4rem",background:C.bg1}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>

          <motion.div {...fUp()} style={{marginBottom:"5rem"}}>
            <Lbl>Pojďme mluvit o vaší střeše</Lbl>
            <h2 className="D" style={{fontSize:"clamp(3rem,5.5vw,5rem)",fontWeight:200,color:C.t,margin:"0 0 1.2rem",lineHeight:1.0,letterSpacing:"-0.01em"}}>
              Kontaktujte <em style={{fontStyle:"italic",color:C.s}}>nás</em>
            </h2>
            <HR w="40px"/>
          </motion.div>

          <div className="sm1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6rem",alignItems:"start"}}>

            {/* Left */}
            <motion.div {...fUp(0.06)}>
              <div style={{marginBottom:"0.4rem"}}>
                <span className="D" style={{fontSize:"1.8rem",fontWeight:300,color:C.t}}>Přemysl Nečas</span>
              </div>
              <p className="J" style={{fontSize:"0.7rem",color:C.s3,letterSpacing:"0.15em",textTransform:"uppercase",margin:"0 0 2.8rem"}}>Mistr pokrývač · Majitel</p>

              <div style={{display:"flex",flexDirection:"column",gap:"0"}}>
                {[
                  {Icon:Phone, lbl:"Telefon / Mobil", val:"737 012 244",              href:"tel:737012244"},
                  {Icon:Mail,  lbl:"E-mail",          val:"premyslnecas@seznam.cz",   href:"mailto:premyslnecas@seznam.cz"},
                ].map(({Icon,lbl,val,href})=>(
                  <a key={lbl} href={href}
                    style={{display:"flex",alignItems:"center",gap:"1.4rem",padding:"1.6rem 0",borderBottom:`1px solid ${C.br}`,transition:"color 0.2s"}}
                    onMouseEnter={e=>{e.currentTarget.querySelector(".cv").style.color=C.s2}}
                    onMouseLeave={e=>{e.currentTarget.querySelector(".cv").style.color=C.t}}
                  >
                    <div style={{width:"40px",height:"40px",borderRadius:"6px",background:C.bg2,border:`1px solid ${C.br}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <Icon size={14} strokeWidth={1.5} style={{color:C.s}}/>
                    </div>
                    <div>
                      <div className="J" style={{fontSize:"0.58rem",letterSpacing:"0.22em",textTransform:"uppercase",color:C.t3,marginBottom:"0.22rem"}}>{lbl}</div>
                      <div className="J cv" style={{fontSize:"1rem",fontWeight:500,color:C.t,transition:"color 0.2s"}}>{val}</div>
                    </div>
                    <ArrowUpRight size={14} style={{color:C.t3,marginLeft:"auto"}}/>
                  </a>
                ))}
                <div style={{display:"flex",alignItems:"center",gap:"1.4rem",padding:"1.6rem 0",borderBottom:`1px solid ${C.br}`}}>
                  <div style={{width:"40px",height:"40px",borderRadius:"6px",background:C.bg2,border:`1px solid ${C.br}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <MapPin size={14} strokeWidth={1.5} style={{color:C.s}}/>
                  </div>
                  <div>
                    <div className="J" style={{fontSize:"0.58rem",letterSpacing:"0.22em",textTransform:"uppercase",color:C.t3,marginBottom:"0.22rem"}}>Adresa</div>
                    <div className="J" style={{fontSize:"1rem",fontWeight:500,color:C.t,lineHeight:1.55}}>7. května 35, Leština 789 71</div>
                    <div className="J" style={{fontSize:"0.78rem",color:C.t3,marginTop:"0.15rem"}}>Okres Šumperk</div>
                  </div>
                </div>
              </div>

              <div style={{marginTop:"2rem",padding:"1.4rem 1.6rem",background:C.bg2,border:`1px solid ${C.br}`,borderRadius:"6px"}}>
                <p className="J" style={{fontSize:"0.82rem",color:C.t2,margin:0,lineHeight:1.85}}>
                  <span style={{color:C.t,fontWeight:500}}>Pracovní doba</span><br/>
                  Po–Pá: 7:00–17:00 · <span style={{color:C.t3}}>So: dle dohody</span>
                </p>
              </div>
            </motion.div>

            {/* Right — CTA */}
            <motion.div {...fUp(0.12)}>
              <div style={{background:C.bg2,border:`1px solid ${C.br}`,borderRadius:"8px",overflow:"hidden"}}>
                {/* Top accent */}
                <div style={{height:"2px",background:`linear-gradient(to right, transparent 0%, ${C.s} 30%, transparent 100%)`,opacity:0.5}}/>
                <div style={{padding:"3rem"}}>
                  <h3 className="D" style={{fontSize:"2rem",fontWeight:300,color:C.t,margin:"0 0 0.5rem"}}>Bezplatná poptávka</h3>
                  <p className="J" style={{fontSize:"0.87rem",color:C.t2,margin:"0 0 2.2rem",lineHeight:1.88}}>
                    Zavolejte nebo napište — ozveme se co nejdříve a připravíme přesnou cenovou nabídku přímo u vás.
                  </p>
                  <div style={{display:"flex",flexDirection:"column",gap:"0.85rem",marginBottom:"2.4rem"}}>
                    {["Bezplatná prohlídka a konzultace","Nabídka do 48 hodin","Zkušený tým s letitou tradicí","Záruční i pozáruční servis"].map(item=>(
                      <div key={item} style={{display:"flex",alignItems:"center",gap:"0.9rem"}}>
                        <div style={{width:"4px",height:"4px",borderRadius:"50%",background:C.s,flexShrink:0}}/>
                        <span className="J" style={{fontSize:"0.86rem",color:C.t2}}>{item}</span>
                      </div>
                    ))}
                  </div>
                  <a href="tel:737012244" className="J" style={{
                    display:"flex",alignItems:"center",justifyContent:"center",gap:"0.65rem",
                    padding:"1.1rem 2rem",background:"#fff",color:"#080808",
                    fontSize:"0.72rem",fontWeight:600,letterSpacing:"0.16em",textTransform:"uppercase",
                    borderRadius:"4px",marginBottom:"0.85rem",transition:"all 0.22s",
                  }}
                    onMouseEnter={e=>{e.currentTarget.style.background=C.s2;e.currentTarget.style.transform="translateY(-2px)"}}
                    onMouseLeave={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.transform=""}}
                  ><Phone size={13} strokeWidth={2}/>Zavolat: 737 012 244</a>
                  <a href="mailto:premyslnecas@seznam.cz" className="J" style={{
                    display:"block",padding:"1rem 2rem",color:C.s,textAlign:"center",
                    fontSize:"0.72rem",fontWeight:400,letterSpacing:"0.14em",textTransform:"uppercase",
                    borderRadius:"4px",border:`1px solid ${C.br2}`,transition:"all 0.22s",
                  }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=C.s;e.currentTarget.style.color=C.s2}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor=C.br2;e.currentTarget.style.color=C.s}}
                  >Napsat e-mail</a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer style={{background:C.bg,borderTop:`1px solid ${C.br}`,padding:"2.8rem 4rem"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem"}}>
          <div className="D" style={{fontSize:"0.95rem",fontWeight:300,color:C.t3}}>
            <span style={{color:C.s,fontWeight:400}}>STŘECHY &amp; IZOLACE</span> · Přemysl Nečas
          </div>
          <div className="J" style={{fontSize:"0.65rem",color:C.t3,letterSpacing:"0.06em"}}>
            Leština 789 71 · Okres Šumperk · 737 012 244
          </div>
          <div className="J" style={{fontSize:"0.62rem",color:"rgba(240,240,240,0.16)"}}>
            © {new Date().getFullYear()}
          </div>
        </div>
      </footer>

      </div>{/* /grain */}
    </>
  );
}
