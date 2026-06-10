import { useEffect, useRef, useState } from 'react'

const testimonials = [
  { text: 'They shipped our payments platform in a quarter, not a year. The architecture held up the moment we scaled: settlement, KYC, ledgers, all of it just worked. This is the team you want building something money flows through.', nm: 'Sarah M.', rl: 'VP Engineering, Fintech' },
  { text: 'We came to them with a messy idea for a learning app and left with a product students actually open every day. They understood the classroom, not just the codebase.', nm: 'Devon K.', rl: 'Founder, EdTech' },
  { text: 'Compliance, uptime, audit trails: the things most studios treat as an afterthought were the first thing they asked about. That is rare, and it is exactly what regulated products need.', nm: 'Carlos B.', rl: 'CTO, HealthTech' },
  { text: 'As a fast-scaling startup, we needed a partner who could grow with us, and they delivered. We launched in three markets without re-platforming once.', nm: 'Leo J.', rl: 'Founder' },
  { text: 'They handed over clean code, real documentation, and a team that could run it without them. Six months in, we have shipped four features on our own. No lock-in, no drama.', nm: 'Anita R.', rl: 'Head of Product' },
]

const team = [
  { nm: 'Priya Nair', rl: 'Product' },
  { nm: 'Elias Vogt', rl: 'Infrastructure' },
  { nm: 'Ezra Eteip Abraham', rl: 'Engineering' },
  { nm: 'Victor Ojemeni', rl: 'Engineering', av: '&hair=shortCombover,buzzcut,fade&facialHair=beardMustache,goatee&facialHairProbability=100' },
]

const projects = [
  { name: 'rooli.co', tag: 'SocialTech', url: 'https://rooli.co' },
  { name: 'liqwifi.com', tag: 'Fintech', url: 'https://liqwifi.com' },
  { name: 'askyourpdf.com', tag: 'EduTech / AI', url: 'https://askyourpdf.com' },
  { name: 'recon.africa', tag: 'Fintech', url: 'https://recon.africa' },
  { name: 'simplicity.ai', tag: 'AI / Business Tech', url: 'https://simplicity.ai' },
]

const stats = [
  { to: 19, suffix: '+', l: 'Products shipped' },
  { to: 6, suffix: '', l: 'Industries served' },
  { to: 99.9, suffix: '%', l: 'Platform uptime', decimals: 1 },
  { to: 4.3, suffix: '', l: 'Client rating', decimals: 1 },
]

const verticals = [
  { tag: 'Fintech', title: 'Payments, lending & wallets', desc: 'Ledgers, settlement, KYC and compliance built in from day one. Products that move money safely at scale.', icon: 'fintech' },
  { tag: 'EdTech', title: 'Learning platforms', desc: 'Engaging, accessible products that schools and learners actually use, from live classrooms to assessment engines.', icon: 'edtech' },
  { tag: 'HealthTech', title: 'Care & records', desc: 'Regulated, audit-ready systems where uptime and data privacy are non-negotiable.', icon: 'healthtech' },
  { tag: 'And beyond', title: 'Whatever you are building', desc: 'Logistics, climate, commerce: if it needs solid engineering and human-centered design, we have built it before.', icon: 'beyond' },
]

const svg = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', width: 34, height: 34, viewBox: '0 0 24 24' }
const ICONS = {
  fintech: (
    <svg {...svg}><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /><line x1="6" y1="15" x2="10" y2="15" /></svg>
  ),
  edtech: (
    <svg {...svg}><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1 2.5 3 6 3s6-2 6-3v-5" /></svg>
  ),
  healthtech: (
    <svg {...svg}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" /><path d="M3.5 12H8l1.5-3 2 5 2-4 1 2h4.5" /></svg>
  ),
  beyond: (
    <svg {...svg}><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" /></svg>
  ),
}

function Reveal({ children, stagger = false, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const base = stagger ? 'reveal-stagger' : 'reveal'
  return (
    <Tag ref={ref} className={`${base} ${seen ? 'in' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}

function CountUp({ to, suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setVal(to); return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const dur = 1400, start = performance.now()
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setVal(to * eased)
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>
}

export default function App() {
  const gaugeRef = useRef(null)
  useEffect(() => {
    const t = setTimeout(() => gaugeRef.current?.classList.add('go'), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="nav" aria-label="Primary">
        <div className="wrap" style={{ padding: 0 }}>
          <div className="nav-inner">
            <a className="brand" href="#home" aria-label="Floxera, home"><span className="dot" aria-hidden="true" />Floxera</a>
            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#work">What we build</a>
              <a href="#projects">Work</a>
              <a href="#about">About</a>
              <a href="#team">Team</a>
              <a href="#contact">Contact</a>
            </div>
            <button className="btn-coral">Start a project</button>
          </div>
        </div>
      </nav>

      <main id="main">
      <header className="hero" id="home">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="eyebrow">Product studio</span>
              <h1 style={{ marginTop: 14 }}>We build the products that move industries</h1>
              <p className="lede">From fintech to edtech and beyond, we design and engineer digital products that people trust and businesses can scale. One team, from first sketch to production.</p>
              <div className="actions">
                <button className="btn-purple">Start a project</button>
                <a className="btn-ghost" href="#projects">See what we’ve built →</a>
              </div>
            </div>
            <div className="collage">
              <div className="card card-gauge">
                <div className="gauge" ref={gaugeRef}><div className="inner">99.9%</div></div>
                <span className="cap">Platform uptime</span>
              </div>
              <div className="card card-balance">
                <div className="row">
                  <div className="pill">$</div>
                  <div><div className="lbl">Processed for clients</div></div>
                </div>
                <div className="amt">over $600k</div>
                <div className="delta">▲ across fintech products</div>
              </div>
              <div className="card card-team">
                <div className="big">19+</div>
                <div className="cap">Products shipped</div>
                <div className="avatars">
                  <span style={{ background: '#a78bfa' }} /><span style={{ background: '#7c5cfc' }} /><span style={{ background: '#ff6b8a' }} /><span style={{ background: '#c4b5fd' }} />
                </div>
              </div>
              <div className="card-phone">
                <div className="phone">
                  <div className="scr big" />
                  <div className="scr" />
                  <div className="scr s2" />
                  <div className="scr coral" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="trust">
        <div className="wrap">
          <Reveal className="cap" as="div">Trusted by teams building in</Reveal>
          <Reveal className="logos" stagger>
            <span>Fintech</span><span>EdTech</span><span>HealthTech</span><span>Logistics</span><span>Commerce</span>
          </Reveal>
        </div>
      </section>

      <section className="section" id="work" aria-labelledby="work-heading">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">What we build</span>
            <h2 id="work-heading" style={{ marginTop: 10 }}>One studio, products across industries</h2>
            <p>We have shipped in regulated, high-stakes spaces where reliability is the whole point, and we bring that bar to everything we touch.</p>
          </Reveal>
          <Reveal className="team-grid" stagger>
            {verticals.map((v) => (
              <div className="member vcard" key={v.tag}>
                <div className="ph">{ICONS[v.icon]}</div>
                <div className="vmeta">
                  <span className="vtag">{v.tag}</span>
                  <div className="vtitle">{v.title}</div>
                  <p className="vdesc">{v.desc}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section tinted" id="projects" aria-labelledby="projects-heading">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Selected work</span>
            <h2 id="projects-heading" style={{ marginTop: 10 }}>Products we have built</h2>
            <p>A few of the platforms we have designed and engineered across fintech, social, edtech and AI.</p>
          </Reveal>
          <Reveal className="team-grid" stagger>
            {projects.map((p) => (
              <a className="member vcard proj" key={p.name} href={p.url} target="_blank" rel="noreferrer">
                <div className="ph">
                  <img
                    src={`https://api.microlink.io/?url=${encodeURIComponent(p.url)}&screenshot=true&meta=false&embed=screenshot.url`}
                    alt={`Preview of ${p.name}`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = `https://placehold.co/600x450/ede9fe/7c5cfc?text=${encodeURIComponent(p.name)}`
                    }}
                  />
                </div>
                <div className="vmeta">
                  <span className="vtag">{p.tag}</span>
                  <div className="vtitle">{p.name}</div>
                  <p className="vdesc">Visit site →</p>
                </div>
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section" id="about" aria-labelledby="about-heading">
        <div className="wrap">
          <div className="story">
            <Reveal>
              <span className="eyebrow">Our story</span>
              <h2 id="about-heading" style={{ marginTop: 14 }}>It started with a frustration</h2>
              <p>We were tired of watching good ideas die in bloated, unreliable software, products that looked fine in a demo and fell apart the moment real users and real money arrived. So we built a studio that does it properly: clean design, solid engineering, and the operational rigor that fintech and regulated products demand. What began as a small team is now a partner to founders and enterprises across the globe.</p>
            </Reveal>
            <Reveal className="story-stats" stagger>
              {stats.map((s) => (
                <div className="stat-card" key={s.l}>
                  <div className="n"><CountUp to={s.to} suffix={s.suffix} decimals={s.decimals || 0} /></div>
                  <div className="l">{s.l}</div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section tinted" aria-labelledby="reviews-heading">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Testimonials</span>
            <h2 id="reviews-heading" style={{ marginTop: 10 }}>What our clients say</h2>
            <p>Founders and product leaders who trusted us to build the thing their business runs on.</p>
          </Reveal>
          <Reveal className="tgrid" stagger>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[0].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[0].nm}</div><div className="rl">{testimonials[0].rl}</div></div></div></div>
            <div className="tcard video"><div className="play" /></div>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[3].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[3].nm}</div><div className="rl">{testimonials[3].rl}</div></div></div></div>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[1].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[1].nm}</div><div className="rl">{testimonials[1].rl}</div></div></div></div>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[2].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[2].nm}</div><div className="rl">{testimonials[2].rl}</div></div></div></div>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[4].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[4].nm}</div><div className="rl">{testimonials[4].rl}</div></div></div></div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="team" aria-labelledby="team-heading">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Our team</span>
            <h2 id="team-heading" style={{ marginTop: 10 }}>The people behind the products</h2>
            <p>A close-knit group of designers, engineers and product thinkers who have shipped in the spaces where getting it wrong is not an option.</p>
          </Reveal>
          <Reveal className="team-grid" stagger>
            {team.map((m) => (
              <div className="member" key={m.nm}>
                <div className="ph">
                  <img
                    src={`https://api.dicebear.com/9.x/personas/svg?seed=${encodeURIComponent(m.nm)}&backgroundColor=ede9fe,ddd6fe${m.av || ''}`}
                    alt={m.nm}
                    loading="lazy"
                  />
                </div>
                <div className="meta"><div className="nm">{m.nm}</div><div className="rl">{m.rl}</div></div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="cta" id="contact" aria-labelledby="cta-heading">
        <Reveal className="wrap">
          <h2 id="cta-heading">Have a product to build?</h2>
          <p>Tell us what you are working on: fintech, edtech, or something the world has not seen yet. We will help you ship it.</p>
          <button className="btn-coral">Start a project</button>
        </Reveal>
      </section>

      </main>

      <footer className="foot" id="blog">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <div className="brand"><span className="dot" />Floxera</div>
              <p>A product studio building fintech, edtech and beyond, with the rigor those industries demand.</p>
            </div>
            <div><h5>Studio</h5><ul><li><a href="#work">What we build</a></li><li><a href="#about">About</a></li><li><a href="#team">Team</a></li><li><a href="#contact">Contact</a></li></ul></div>
            <div><h5>Industries</h5><ul><li><a href="#">Fintech</a></li><li><a href="#">EdTech</a></li><li><a href="#">HealthTech</a></li><li><a href="#">Commerce</a></li></ul></div>
            <div><h5>Connect</h5><ul><li><a href="#">LinkedIn</a></li><li><a href="#">X / Twitter</a></li><li><a href="#">Careers</a></li><li><a href="#">Blog</a></li></ul></div>
          </div>
          <div className="bar">
            <span>© 2026 Floxera Studio. All rights reserved.</span>
            <span>Privacy · Terms · Cookies</span>
          </div>
        </div>
      </footer>
    </>
  )
}
