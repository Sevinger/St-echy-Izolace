import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Phone, Mail, MapPin, ChevronDown,
  Home, Layers, Wrench, Shield, Sun, ArrowRight, ArrowUpRight,
} from 'lucide-react'

/* ─── Design tokens ──────────────────────────────────────────────────────── */
const C = {
  bg:  '#080808', bg1: '#0f0f0f', bg2: '#161616', bg3: '#1e1e1e',
  br:  'rgba(255,255,255,0.08)', br2: 'rgba(255,255,255,0.15)',
  t:   '#EFEFEF', t2: 'rgba(239,239,239,0.52)', t3: 'rgba(239,239,239,0.24)',
  s:   '#9A9A9A', s2: '#D0D0D0', s3: '#555555',
}

const VIDEO_SRC = 'https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4'

const NAV_LINKS = [
  { l: 'Služby',       h: '#sluzby'       },
  { l: 'Specializace', h: '#specializace'  },
  { l: 'Detaily',      h: '#technicke'     },
  { l: 'Kontakt',      h: '#kontakt'       },
]

const SERVICES = [
  { Icon: Home,   t: 'Šikmé střechy',    d: 'Kompletní realizace od tesařských prací po finální pokrytí. Tradiční i moderní materiály pro každý typ objektu a sklon.' },
  { Icon: Layers, t: 'Ploché střechy',   d: 'Hydroizolace, zateplování a revitalizace plochých střech. Spolehlivé řešení pro průmyslové i rezidenční stavby.' },
  { Icon: Wrench, t: 'Klempířské práce', d: 'Oplechování říms, žlaby, svody — veškeré detaily pro bezchybné odvodnění střechy bez kompromisů.' },
  { Icon: Shield, t: 'Sanace krovů',     d: 'Diagnostika, oprava a ošetření krovů. Výměna prvků, statické posílení, impregnace dřeva.' },
]

const fUp = (d = 0) => ({
  initial:      { opacity: 0, y: 30 },
  whileInView:  { opacity: 1, y: 0 },
  viewport:     { once: true },
  transition:   { duration: 0.8, delay: d, ease: [0.16, 1, 0.3, 1] },
})

/* ─── Shared sub-components ─────────────────────────────────────────────── */
function Lbl({ children }) {
  return (
    <p className="J" style={{
      fontSize: '0.58rem', letterSpacing: '0.38em', textTransform: 'uppercase',
      color: C.s3, fontWeight: 500, margin: '0 0 1rem',
    }}>{children}</p>
  )
}

function Rule() {
  return <div style={{ width: '36px', height: '1px', background: C.s, margin: '1.4rem 0', opacity: 0.6 }} />
}

function DCard({ children, style = {} }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background:   hov ? C.bg2 : C.bg1,
        border:       `1px solid ${hov ? C.br2 : C.br}`,
        borderRadius: '10px',
        transition:   'all 0.28s ease',
        transform:    hov ? 'translateY(-3px)' : 'none',
        ...style,
      }}
    >{children}</div>
  )
}

/* ═════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const { scrollY } = useScroll()
  const heroY  = useTransform(scrollY, [0, 700], [0, 150])
  const heroOp = useTransform(scrollY, [0, 480], [1, 0])

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════════════ */}
      <section style={{
        position: 'relative', width: '100%', height: '100vh',
        overflow: 'hidden', background: '#040404',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>

        {/* ── Animated atmospheric fallback (always visible under video) */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: '#060608' }}>
          {/* Drifting light blobs */}
          {[
            { w:'70vw', h:'65vw', top:'-15%', left:'-15%', bg:'radial-gradient(circle, rgba(55,55,70,0.55) 0%, transparent 68%)', blur:'90px', anim:'drift1 18s ease-in-out infinite' },
            { w:'55vw', h:'55vw', top:'10%',  right:'-10%',bg:'radial-gradient(circle, rgba(35,35,50,0.45) 0%, transparent 65%)', blur:'110px',anim:'drift2 22s ease-in-out infinite' },
            { w:'50vw', h:'45vw', bottom:'-5%',left:'20%', bg:'radial-gradient(circle, rgba(45,42,55,0.38) 0%, transparent 70%)', blur:'100px',anim:'drift3 16s ease-in-out infinite' },
          ].map((b, i) => (
            <div key={i} style={{
              position: 'absolute',
              width: b.w, height: b.h,
              top: b.top, left: b.left, right: b.right, bottom: b.bottom,
              background: b.bg,
              filter: `blur(${b.blur})`,
              animation: b.anim,
              borderRadius: '50%',
            }} />
          ))}
        </div>

        {/* ── VIDEO ── always opacity:1, no JS gate */}
        <video
          autoPlay loop muted playsInline
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
            zIndex: 1,
            opacity: 1,
          }}
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>

        {/* ── Cinematic overlays (z-index 2+) */}
        <div style={{ position:'absolute', inset:0, zIndex:2, background:'rgba(4,4,6,0.45)' }} />
        <div style={{ position:'absolute', inset:0, zIndex:2,
          background:'radial-gradient(ellipse 80% 70% at 50% 55%, transparent 18%, rgba(0,0,0,0.60) 100%)' }} />
        <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'40%', zIndex:2,
          background:'linear-gradient(to bottom, transparent, rgba(4,4,6,0.88) 70%, #080808 100%)' }} />
        <div style={{ position:'absolute', top:0, left:0, right:0, height:'200px', zIndex:2,
          background:'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent)' }} />

        {/* ── NAV — pill, top-centre */}
        <div style={{
          position: 'absolute', top: '1.8rem', left: '50%', transform: 'translateX(-50%)',
          zIndex: 100, display: 'flex', alignItems: 'center', gap: '0.75rem',
          animation: 'fadeIn 0.8s 0.1s both',
          whiteSpace: 'nowrap',
        }}>
          {/* Logo circle */}
          <div style={{
            width: '44px', height: '44px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.95)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, boxShadow: '0 2px 20px rgba(0,0,0,0.5)',
          }}>
            <span className="D" style={{ fontSize:'1rem', fontWeight:700, color:'#080808', lineHeight:1 }}>S</span>
          </div>

          {/* Links pill */}
          <nav style={{
            display: 'flex', alignItems: 'center',
            background: 'rgba(12,12,14,0.80)',
            backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: '100px',
            padding: '0 0.4rem',
            boxShadow: '0 4px 32px rgba(0,0,0,0.55)',
          }}>
            {NAV_LINKS.map(({ l, h }, i) => (
              <a key={h} href={h} className="J" style={{
                padding: '0.72rem 1.3rem',
                fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.1em',
                textTransform: 'uppercase', color: 'rgba(210,210,210,0.72)',
                transition: 'color 0.2s',
                borderRight: i < NAV_LINKS.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(210,210,210,0.72)'}
              >{l}</a>
            ))}
          </nav>
        </div>

        {/* ── Hero text — centred */}
        <motion.div style={{ y: heroY, opacity: heroOp, position: 'relative', zIndex: 10,
          display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
          padding: '0 2rem', marginTop: 'calc(50vh - 190px)',
        }}>

          {/* Badge pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.55rem',
              padding: '0.42rem 1.15rem',
              background: 'rgba(18,18,20,0.75)',
              backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(255,255,255,0.16)',
              borderRadius: '100px', marginBottom: '2.2rem',
            }}
          >
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: C.s2 }} />
            <span className="J" style={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.s2, fontWeight: 500 }}>
              Mistr pokrývač · Šumperk &amp; okolí
            </span>
          </motion.div>

          {/* Heading line 1 */}
          <div style={{ overflow: 'hidden', marginBottom: '0.1rem' }}>
            <motion.h1 className="D ht"
              initial={{ y: '104%' }} animate={{ y: 0 }}
              transition={{ duration: 1.05, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontSize: 'clamp(4rem,10vw,9.5rem)', fontWeight: 300, color: '#fff',
                lineHeight: 0.9, margin: 0, letterSpacing: '-0.025em' }}
            >Střechy</motion.h1>
          </div>

          {/* Heading line 2 */}
          <div style={{ overflow: 'hidden', marginBottom: '2.6rem' }}>
            <motion.h1 className="D ht"
              initial={{ y: '104%' }} animate={{ y: 0 }}
              transition={{ duration: 1.05, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontSize: 'clamp(4rem,10vw,9.5rem)', fontWeight: 200, fontStyle: 'italic',
                color: C.s2, lineHeight: 0.9, margin: 0, letterSpacing: '-0.025em' }}
            >&amp; Izolace</motion.h1>
          </div>

          {/* CTA pill */}
          <motion.a href="#kontakt" className="J"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.66 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.65rem',
              padding: '0.9rem 2.3rem',
              background: 'rgba(18,18,20,0.68)',
              backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.22)',
              borderRadius: '100px',
              fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.18em',
              textTransform: 'uppercase', color: 'rgba(228,228,228,0.88)',
              transition: 'all 0.28s ease',
              boxShadow: '0 4px 28px rgba(0,0,0,0.45)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.14)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.42)'
              e.currentTarget.style.color = '#fff'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(18,18,20,0.68)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)'
              e.currentTarget.style.color = 'rgba(228,228,228,0.88)'
              e.currentTarget.style.transform = ''
            }}
          >
            Poptávka zdarma <ArrowRight size={13} />
          </motion.a>
        </motion.div>

        {/* Scroll cue */}
        <div style={{
          position: 'absolute', bottom: '2.2rem', left: '50%', transform: 'translateX(-50%)',
          zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.45rem',
          color: 'rgba(255,255,255,0.2)', animation: 'fadeIn 1s 1.8s both',
        }}>
          <ChevronDown size={14} style={{ animation: 'bob 2.2s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 2 — Služby
      ════════════════════════════════════════════════════════════════ */}
      <section id="sluzby" className="sec" style={{ padding: '8rem 4rem', background: C.bg }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

          <motion.div {...fUp()} style={{ marginBottom: '4.5rem' }}>
            <Lbl>Co nabízíme</Lbl>
            <h2 className="D" style={{ fontSize: 'clamp(2.4rem,4vw,3.6rem)', fontWeight: 300, color: C.t, margin: '0 0 0.4rem', lineHeight: 1.05 }}>
              Kompletní realizace střech
            </h2>
            <Rule />
            <p className="J" style={{ fontSize: '0.9rem', color: C.t2, maxWidth: '480px', margin: 0, lineHeight: 1.9 }}>
              Od tesařských a pokrývačských prací po klempířské detaily —
              vše zajistíme pod jednou střechou, od A do Z.
            </p>
          </motion.div>

          {/* 4-col grid with 1px gap lines */}
          <div className="g4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1px', background: C.br, border: `1px solid ${C.br}` }}>
            {SERVICES.map(({ Icon, t, d }, i) => (
              <motion.div key={t} {...fUp(i * 0.07)}>
                <div style={{ background: C.bg, padding: '2.4rem 2rem', height: '100%', transition: 'background 0.25s' }}
                  onMouseEnter={e => e.currentTarget.style.background = C.bg1}
                  onMouseLeave={e => e.currentTarget.style.background = C.bg}
                >
                  <div style={{ marginBottom: '1.4rem', paddingBottom: '1.4rem', borderBottom: `1px solid ${C.br}` }}>
                    <Icon size={18} strokeWidth={1.3} style={{ color: C.s }} />
                  </div>
                  <h3 className="D" style={{ fontSize: '1.22rem', fontWeight: 600, color: C.t, margin: '0 0 0.7rem' }}>{t}</h3>
                  <p className="J" style={{ fontSize: '0.82rem', color: C.t2, lineHeight: 1.85, margin: '0 0 1.6rem' }}>{d}</p>
                  <a href="#kontakt" className="J" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: C.s3, transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = C.s2}
                    onMouseLeave={e => e.currentTarget.style.color = C.s3}
                  >Detail <ArrowRight size={11} /></a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div {...fUp(0.2)} style={{ marginTop: '1px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1px', background: C.br }}>
            {[['20+','let zkušeností'],['500+','realizovaných střech'],['100%','záruka kvality']].map(([n, l]) => (
              <div key={l} style={{ background: C.bg1, padding: '2.4rem', textAlign: 'center' }}>
                <div className="D" style={{ fontSize: '3.2rem', fontWeight: 200, color: C.s2, lineHeight: 1 }}>{n}</div>
                <div className="J" style={{ fontSize: '0.6rem', color: C.t3, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: '0.5rem' }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 3 — Specializace
      ════════════════════════════════════════════════════════════════ */}
      <section id="specializace" className="sec" style={{ padding: '8rem 4rem', background: C.bg1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div {...fUp()} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }} className="g2">

            {/* Left */}
            <div>
              <Lbl>Naše specializace</Lbl>
              <h2 className="D" style={{ fontSize: 'clamp(2.6rem,4.5vw,4.2rem)', fontWeight: 300, color: C.t, margin: '0', lineHeight: 0.95 }}>Přírodní</h2>
              <h2 className="D" style={{ fontSize: 'clamp(2.6rem,4.5vw,4.2rem)', fontWeight: 200, fontStyle: 'italic', color: C.s, margin: '0 0 2rem', lineHeight: 0.95 }}>Břidlice</h2>
              <Rule />
              <p className="J" style={{ fontSize: '0.9rem', color: C.t2, lineHeight: 1.95, margin: '0 0 2.2rem' }}>
                Přírodní břidlice je materiál výjimečné trvanlivosti a estetiky.
                Specializujeme se na náročné detaily vyžadující skutečnou řemeslnou zručnost —
                od vykrývaných úžlabí po tvarové prvky volských ok.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {['Vykrývaná úžlabí','Volská oka (oeil-de-boeuf)','Tradiční a moderní pokládka','Individuální vzory a tvarové detaily','Opravy a doplnění stávající břidlice'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', padding: '1rem 0', borderBottom: `1px solid ${C.br}` }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: C.s, flexShrink: 0 }} />
                    <span className="J" style={{ fontSize: '0.86rem', color: C.t2 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: C.br }}>
              <div style={{ background: C.bg2, padding: '2.8rem' }}>
                <div style={{ width: '24px', height: '1px', background: C.s3, marginBottom: '1.6rem' }} />
                <blockquote className="D" style={{ fontSize: 'clamp(1.4rem,2.2vw,1.85rem)', fontStyle: 'italic', fontWeight: 300, color: C.t, lineHeight: 1.5, margin: '0 0 1.4rem' }}>
                  „Každá střecha je jiná.<br />Každá zaslouží péči."
                </blockquote>
                <p className="J" style={{ fontSize: '0.68rem', color: C.t3, letterSpacing: '0.1em', margin: 0 }}>— Přemysl Nečas, Mistr pokrývač</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: C.br }}>
                {[['Tesaři','Krovy, vazníky, dřevo'],['Pokrývači','Tašky, bridlice, plech'],['Klempíři','Žlaby, oplechování'],['Sanace','Opravy, impregnace']].map(([n, d]) => (
                  <div key={n} style={{ background: C.bg2, padding: '1.6rem' }}>
                    <div className="J" style={{ fontSize: '0.72rem', fontWeight: 600, color: C.s, marginBottom: '0.35rem' }}>{n}</div>
                    <div className="J" style={{ fontSize: '0.75rem', color: C.t3, lineHeight: 1.6 }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 4 — Technické detaily
      ════════════════════════════════════════════════════════════════ */}
      <section id="technicke" className="sec" style={{ padding: '8rem 4rem', background: C.bg }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

          <motion.div {...fUp()} style={{ marginBottom: '4.5rem' }}>
            <Lbl>Specializované práce</Lbl>
            <h2 className="D" style={{ fontSize: 'clamp(2.4rem,4vw,3.6rem)', fontWeight: 300, color: C.t, margin: '0 0 0.4rem', lineHeight: 1.05 }}>
              Technické detaily
            </h2>
            <Rule />
          </motion.div>

          <div className="g2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: C.br, marginBottom: '1px' }}>
            {[
              { Icon: Layers, t: 'Zateplování plochých střech', sub: 'Certifikované systémy · garantovaná životnost',
                items: ['Tepelná izolace EPS / PIR / XPS','Hydroizolační souvrství — fólie, asfaltové pásy','Zelené střechy a pochozí terasy','Revitalizace a komplexní opravy'] },
              { Icon: Sun, t: 'Montáž střešních oken', sub: 'Montáž bez kompromisů · odvodnění v ceně',
                items: ['Střešní okna Velux, Fakro a další','Zasklení zimních zahrad a světlíků','Světlovody a klapky pro odvětrání','Precizní oplechování a těsnění'] },
            ].map(({ Icon, t, sub, items }, i) => (
              <motion.div key={t} {...fUp(i * 0.09)}>
                <div style={{ background: C.bg, padding: '3rem', height: '100%', transition: 'background 0.25s' }}
                  onMouseEnter={e => e.currentTarget.style.background = C.bg1}
                  onMouseLeave={e => e.currentTarget.style.background = C.bg}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem', marginBottom: '2.2rem' }}>
                    <div style={{ width: '46px', height: '46px', borderRadius: '6px', background: C.bg2, border: `1px solid ${C.br}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} strokeWidth={1.3} style={{ color: C.s }} />
                    </div>
                    <div>
                      <h3 className="D" style={{ fontSize: '1.45rem', fontWeight: 600, color: C.t, margin: '0 0 0.2rem' }}>{t}</h3>
                      <p className="J" style={{ fontSize: '0.6rem', color: C.s3, letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0 }}>{sub}</p>
                    </div>
                  </div>
                  {items.map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.9rem' }}>
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: C.s, flexShrink: 0, marginTop: '0.52rem' }} />
                      <span className="J" style={{ fontSize: '0.85rem', color: C.t2, lineHeight: 1.75 }}>{item}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: '2rem', paddingTop: '1.6rem', borderTop: `1px solid ${C.br}` }}>
                    <a href="#kontakt" className="J" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: C.s3, transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = C.s2}
                      onMouseLeave={e => e.currentTarget.style.color = C.s3}
                    >Nezávazná poptávka <ArrowRight size={11} /></a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* How it works */}
          <motion.div {...fUp(0.14)}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1px', background: C.br }} className="gp">
              {[['01','Poptávka','Zavolejte nebo napište — odpovíme do 24 h.'],['02','Prohlídka','Bezplatně přijedeme a zkontrolujeme střechu.'],['03','Nabídka','Připravíme přesnou cenovou kalkulaci.'],['04','Realizace','Odvedeme práci rychle, čistě a s garancí.']].map(([n, t, d]) => (
                <div key={n} style={{ background: C.bg1, padding: '2.4rem 2rem' }}>
                  <div className="D" style={{ fontSize: '2.5rem', fontWeight: 200, color: 'rgba(255,255,255,0.07)', lineHeight: 1, marginBottom: '0.7rem' }}>{n}</div>
                  <div className="J" style={{ fontSize: '0.85rem', fontWeight: 600, color: C.t, marginBottom: '0.45rem' }}>{t}</div>
                  <div className="J" style={{ fontSize: '0.78rem', color: C.t3, lineHeight: 1.75 }}>{d}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          KONTAKT
      ════════════════════════════════════════════════════════════════ */}
      <section id="kontakt" className="sec" style={{ padding: '8rem 4rem', background: C.bg1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

          <motion.div {...fUp()} style={{ marginBottom: '5rem' }}>
            <Lbl>Pojďme mluvit o vaší střeše</Lbl>
            <h2 className="D" style={{ fontSize: 'clamp(3rem,5.5vw,5.2rem)', fontWeight: 200, color: C.t, margin: '0 0 1.2rem', lineHeight: 0.98, letterSpacing: '-0.015em' }}>
              Kontaktujte <em style={{ fontStyle: 'italic', color: C.s }}>nás</em>
            </h2>
            <Rule />
          </motion.div>

          <div className="g2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>

            {/* Left — details */}
            <motion.div {...fUp(0.06)}>
              <div style={{ marginBottom: '0.3rem' }}>
                <span className="D" style={{ fontSize: '1.9rem', fontWeight: 300, color: C.t }}>Přemysl Nečas</span>
              </div>
              <p className="J" style={{ fontSize: '0.65rem', color: C.s3, letterSpacing: '0.16em', textTransform: 'uppercase', margin: '0 0 2.8rem' }}>
                Mistr pokrývač · Majitel
              </p>

              {[
                { Icon: Phone, lbl: 'Telefon / Mobil', val: '737 012 244',            href: 'tel:737012244' },
                { Icon: Mail,  lbl: 'E-mail',          val: 'premyslnecas@seznam.cz', href: 'mailto:premyslnecas@seznam.cz' },
              ].map(({ Icon, lbl, val, href }) => (
                <a key={lbl} href={href} style={{ display: 'flex', alignItems: 'center', gap: '1.4rem', padding: '1.6rem 0', borderBottom: `1px solid ${C.br}` }}
                  onMouseEnter={e => e.currentTarget.querySelector('.cv').style.color = C.s2}
                  onMouseLeave={e => e.currentTarget.querySelector('.cv').style.color = C.t}
                >
                  <div style={{ width: '40px', height: '40px', borderRadius: '6px', background: C.bg2, border: `1px solid ${C.br}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={14} strokeWidth={1.5} style={{ color: C.s }} />
                  </div>
                  <div>
                    <div className="J" style={{ fontSize: '0.56rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.t3, marginBottom: '0.22rem' }}>{lbl}</div>
                    <div className="J cv" style={{ fontSize: '1rem', fontWeight: 500, color: C.t, transition: 'color 0.2s' }}>{val}</div>
                  </div>
                  <ArrowUpRight size={13} style={{ color: C.t3, marginLeft: 'auto' }} />
                </a>
              ))}

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.4rem', padding: '1.6rem 0', borderBottom: `1px solid ${C.br}` }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '6px', background: C.bg2, border: `1px solid ${C.br}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={14} strokeWidth={1.5} style={{ color: C.s }} />
                </div>
                <div>
                  <div className="J" style={{ fontSize: '0.56rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: C.t3, marginBottom: '0.22rem' }}>Adresa</div>
                  <div className="J" style={{ fontSize: '1rem', fontWeight: 500, color: C.t, lineHeight: 1.5 }}>7. května 35, Leština 789 71</div>
                  <div className="J" style={{ fontSize: '0.78rem', color: C.t3, marginTop: '0.15rem' }}>Okres Šumperk</div>
                </div>
              </div>

              <div style={{ marginTop: '2rem', padding: '1.4rem 1.6rem', background: C.bg2, border: `1px solid ${C.br}`, borderRadius: '6px' }}>
                <p className="J" style={{ fontSize: '0.82rem', color: C.t2, margin: 0, lineHeight: 1.85 }}>
                  <span style={{ color: C.t, fontWeight: 500 }}>Pracovní doba</span><br />
                  Po–Pá: 7:00–17:00 &nbsp;·&nbsp; <span style={{ color: C.t3 }}>So: dle dohody</span>
                </p>
              </div>
            </motion.div>

            {/* Right — CTA */}
            <motion.div {...fUp(0.12)}>
              <div style={{ background: C.bg2, border: `1px solid ${C.br}`, borderRadius: '8px', overflow: 'hidden' }}>
                <div style={{ height: '1px', background: `linear-gradient(to right, transparent, ${C.br2}, transparent)`, opacity: 0.8 }} />
                <div style={{ padding: '3rem' }}>
                  <h3 className="D" style={{ fontSize: '2rem', fontWeight: 300, color: C.t, margin: '0 0 0.5rem' }}>Bezplatná poptávka</h3>
                  <p className="J" style={{ fontSize: '0.87rem', color: C.t2, margin: '0 0 2.2rem', lineHeight: 1.9 }}>
                    Zavolejte nebo napište e-mail — ozveme se co nejdříve a připravíme přesnou cenovou nabídku přímo u vás.
                  </p>
                  {['Bezplatná prohlídka a konzultace','Nabídka do 48 hodin','Zkušený tým s letitou tradicí','Záruční i pozáruční servis'].map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '0.82rem' }}>
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: C.s, flexShrink: 0 }} />
                      <span className="J" style={{ fontSize: '0.86rem', color: C.t2 }}>{item}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: '2.2rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    <a href="tel:737012244" className="J" style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.65rem',
                      padding: '1.1rem 2rem', background: '#fff', color: '#080808',
                      fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase',
                      borderRadius: '4px', transition: 'all 0.22s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = C.s2; e.currentTarget.style.transform = 'translateY(-2px)' }}
                      onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = '' }}
                    ><Phone size={13} strokeWidth={2} /> Zavolat: 737 012 244</a>
                    <a href="mailto:premyslnecas@seznam.cz" className="J" style={{
                      display: 'block', padding: '1rem 2rem', color: C.s, textAlign: 'center',
                      fontSize: '0.72rem', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase',
                      borderRadius: '4px', border: `1px solid ${C.br2}`, transition: 'all 0.22s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = C.s; e.currentTarget.style.color = C.s2 }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = C.br2; e.currentTarget.style.color = C.s }}
                    >Napsat e-mail</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════════════════════════ */}
      <footer style={{ background: C.bg, borderTop: `1px solid ${C.br}`, padding: '2.8rem 4rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="D" style={{ fontSize: '0.95rem', fontWeight: 300, color: C.t3 }}>
            <span style={{ color: C.s, fontWeight: 400 }}>STŘECHY &amp; IZOLACE</span> · Přemysl Nečas
          </div>
          <div className="J" style={{ fontSize: '0.65rem', color: C.t3, letterSpacing: '0.06em' }}>
            Leština 789 71 · Okres Šumperk · 737 012 244
          </div>
          <div className="J" style={{ fontSize: '0.62rem', color: 'rgba(240,240,240,0.14)' }}>
            © {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </>
  )
}
