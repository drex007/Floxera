const testimonials = [
  { stars: 5, text: 'Everything just works — and that is rare. We tried multiple tools for internal collaboration, but this one stood out for its clarity and ease of use. The UI is not only beautiful, it actually helps.', nm: 'Sarah M.', rl: 'Product Manager' },
  { stars: 5, text: 'We used a lot of tools in the past, but this one feels like it was built for us. Being able to customize views, tags and workflows has been a huge productivity boost for our marketing campaigns.', nm: 'Devon K.', rl: 'Growth Lead' },
  { stars: 5, text: 'What impressed me most was the onboarding — though it is excellent, we hardly needed it. The team behind it clearly listens to feedback. Since we started using the platform, we have already cut releases.', nm: 'Carlos B.', rl: 'Engineering Manager' },
  { stars: 5, text: 'As a fast-scaling startup, we needed a tool that could grow with us — and this platform delivered. We onboarded our team in less than a week without any steep learning curve.', nm: 'Leo J.', rl: 'Founder' },
  { stars: 5, text: 'Our team handles dozens of tasks across departments, and we used to rely on a mix of spreadsheets and email. Since switching, we have automated 40% of that workload. No exaggeration.', nm: 'Anita R.', rl: 'Operations' },
]

const team = [
  { nm: 'Maya Okonkwo', rl: 'Design Lead' },
  { nm: 'Tobi Adeyemi', rl: 'Engineering' },
  { nm: 'Priya Nair', rl: 'Product' },
  { nm: 'ELias Vogt', rl: 'Research' },
]

export default function App() {
  return (
    <>
      <nav className="nav">
        <div className="wrap" style={{padding:0}}>
          <div className="nav-inner">
            <div className="brand"><span className="dot" />Neurix</div>
            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#products">Products</a>
              <a href="#blog">Blog</a>
              <a href="#pricing">Pricing</a>
            </div>
            <button className="btn-coral">Send inquiry</button>
          </div>
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="eyebrow">About Neurix</span>
              <h1 style={{marginTop:14}}>Simplifying work through design</h1>
              <p className="lede">Driven by design. Powered by data. Focused on people. We help teams unlock their full potential with ethical, scalable and user-first technology.</p>
              <div className="actions">
                <button className="btn-purple">Get a demo</button>
                <a className="btn-ghost" href="#products">See how it works →</a>
              </div>
            </div>
            <div className="collage">
              <div className="card card-gauge">
                <div className="gauge"><div className="inner">80%</div></div>
                <span className="cap">Progress this quarter</span>
              </div>
              <div className="card card-balance">
                <div className="row">
                  <div className="pill">$</div>
                  <div><div className="lbl">Total amount</div></div>
                </div>
                <div className="amt">$52,012.00</div>
                <div className="delta">▲ +$2,012.00 today</div>
              </div>
              <div className="card card-team">
                <div className="big">80+</div>
                <div className="cap">Hardworking teammates</div>
                <div className="avatars">
                  <span style={{background:'#a78bfa'}} /><span style={{background:'#7c5cfc'}} /><span style={{background:'#ff6b8a'}} /><span style={{background:'#c4b5fd'}} />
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
          <div className="cap">Trusted by teams at</div>
          <div className="logos">
            <span>Google</span><span>Webflow</span><span>Notion</span><span>Figma</span><span>Shopify</span>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap">
          <div className="story">
            <div>
              <span className="eyebrow">Our story</span>
              <h2 style={{marginTop:14}}>It all started with a frustration</h2>
              <p>We were tired of bloated, clunky software that slowed teams down instead of lifting them up. So we created a better way — combining clean design, ethical AI and intuitive functionality. What began as a small side project is now a growing platform trusted by thousands of users across the globe.</p>
            </div>
            <div className="story-stats">
              <div className="stat-card"><div className="n">98%</div><div className="l">Satisfaction rate</div></div>
              <div className="stat-card"><div className="n">12k+</div><div className="l">Active workspaces</div></div>
              <div className="stat-card"><div className="n">40%</div><div className="l">Less busywork</div></div>
              <div className="stat-card"><div className="n">4.9</div><div className="l">Average rating</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Testimonials</span>
            <h2 style={{marginTop:10}}>Proven by people who use it</h2>
            <p>Join thousands of satisfied users who trust us to power their workflows every day.</p>
          </div>
          <div className="tgrid">
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[0].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[0].nm}</div><div className="rl">{testimonials[0].rl}</div></div></div></div>
            <div className="tcard video"><div className="play" /></div>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[3].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[3].nm}</div><div className="rl">{testimonials[3].rl}</div></div></div></div>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[1].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[1].nm}</div><div className="rl">{testimonials[1].rl}</div></div></div></div>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[2].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[2].nm}</div><div className="rl">{testimonials[2].rl}</div></div></div></div>
            <div className="tcard"><div className="stars">★★★★★</div><p>{testimonials[4].text}</p><div className="who"><div className="av" /><div><div className="nm">{testimonials[4].nm}</div><div className="rl">{testimonials[4].rl}</div></div></div></div>
          </div>
        </div>
      </section>

      <section className="section" id="products">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Our team</span>
            <h2 style={{marginTop:10}}>Meet the people behind the product</h2>
            <p>We are a diverse group of designers, engineers and thinkers united by one mission: building technology that makes the simpler, smarter and more human.</p>
          </div>
          <div className="team-grid">
            {team.map((m) => (
              <div className="member" key={m.nm}>
                <div className="ph" />
                <div className="meta"><div className="nm">{m.nm}</div><div className="rl">{m.rl}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" id="pricing">
        <div className="wrap">
          <h2>Start building with Neurix today</h2>
          <p>Bring your team onto one calm, well-designed workspace. Free for the first 14 days, no card required.</p>
          <button className="btn-coral">Get a demo</button>
        </div>
      </section>

      <footer className="foot" id="blog">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <div className="brand"><span className="dot" />Neurix</div>
              <p>Simplifying work through design, data and a relentless focus on people.</p>
            </div>
            <div><h5>Product</h5><ul><li><a href="#">Features</a></li><li><a href="#">Pricing</a></li><li><a href="#">Integrations</a></li><li><a href="#">Changelog</a></li></ul></div>
            <div><h5>Company</h5><ul><li><a href="#">About</a></li><li><a href="#">Careers</a></li><li><a href="#">Blog</a></li><li><a href="#">Contact</a></li></ul></div>
            <div><h5>Resources</h5><ul><li><a href="#">Docs</a></li><li><a href="#">Community</a></li><li><a href="#">Support</a></li><li><a href="#">Status</a></li></ul></div>
          </div>
          <div className="bar">
            <span>© 2026 Neurix Labs. All rights reserved.</span>
            <span>Privacy · Terms · Cookies</span>
          </div>
        </div>
      </footer>
    </>
  )
}
