import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Github, Linkedin, Mail, Phone, Download, ArrowDown, Snowflake, Bus, Award, Trophy, GraduationCap, Send, Code2 } from 'lucide-react'
import { profile, nav, skills, jobs, projects, education, certs } from './data'

const id = (s) => s.toLowerCase()
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6 } }

function Section({ name, title, children, tone }) {
  return (
    <section id={id(name)} className={`py-24 md:py-32 ${tone || ''}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.h2 {...reveal} className="mb-14 max-w-3xl text-4xl font-extrabold tracking-tight text-cream md:text-6xl">{title}</motion.h2>
        {children}
      </div>
    </section>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach((n) => { const el = document.getElementById(id(n)); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-forest/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Primary">
        <a href="#home" className="text-lg font-extrabold text-cream">Sashwanth<span className="text-sage"> V R</span></a>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n}><a href={`#${id(n)}`} aria-current={active === id(n) ? 'true' : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${active === id(n) ? 'bg-cream text-forest' : 'text-cream/70 hover:text-cream'}`}>{n}</a></li>
          ))}
        </ul>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <ul className="border-t border-cream/10 bg-forest px-5 pb-4 lg:hidden">
          {nav.map((n) => <li key={n}><a onClick={() => setOpen(false)} href={`#${id(n)}`} className={`block py-3 font-medium ${active === id(n) ? 'text-sage' : 'text-cream/80'}`}>{n}</a></li>)}
        </ul>
      )}
    </header>
  )
}

function HeroGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm" aria-hidden="true">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-full border border-dashed border-sage/50" />
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} className="absolute inset-8 rounded-full border border-cream/30" />
      <div className="absolute inset-16 flex items-center justify-center rounded-full bg-gradient-to-br from-pine to-forest shadow-[0_0_80px_rgba(91,157,127,.35)]">
        <Code2 className="h-20 w-20 text-cream" strokeWidth={1.4} />
      </div>
      {['Java', 'React', 'AWS', 'Flutter'].map((t, i) => (
        <motion.span key={t} animate={{ y: [0, -8, 0] }} transition={{ duration: 4 + i, repeat: Infinity }}
          className="absolute rounded-full border border-cream/20 bg-forest px-3 py-1 text-xs font-semibold text-cream"
          style={{ top: ['6%', '18%', '78%', '88%'][i], left: ['10%', '78%', '4%', '66%'][i] }}>{t}</motion.span>
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-pine/40 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-4 text-sm font-semibold tracking-widest text-sage">HELLO, I'M</p>
          <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight text-cream sm:text-7xl md:text-8xl">Sashwanth V R</h1>
          <p className="mt-6 max-w-2xl text-lg font-semibold text-white md:text-xl">Computer Science Engineering Student | Full Stack Developer | Software Developer</p>
          <p className="mt-4 max-w-xl text-cream/70">Building practical digital solutions through code, creativity, and innovation. Passionate about software development, modern web technologies, and solving real-world problems.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 font-bold text-forest transition hover:bg-white">Explore My Work <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" /></a>
            <a href="/resume.pdf" download="Sashwanth_V_R_Resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-6 py-3 font-bold text-cream transition hover:bg-pine"><Download className="h-4 w-4" /> Download Resume</a>
          </div>
          <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-sage/40 bg-pine/30 px-4 py-2 text-sm text-cream">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sage" /></span>
            Open to Internship & Placement Opportunities
          </p>
        </div>
        <HeroGraphic />
      </div>
    </section>
  )
}

function About() {
  const hl = ['B.E. Computer Science and Engineering', 'CGPA: 7.18', 'Based in Coimbatore, India', 'Interested in Software Development']
  return (
    <Section name="About" title="A Little About Me">
      <div className="grid gap-10 md:grid-cols-2">
        <motion.div {...reveal} className="space-y-5 text-lg leading-relaxed text-cream/75">
          <p>I am a Computer Science and Engineering student at KPR Institute of Engineering and Technology, Coimbatore. I have a strong foundation in Java programming, frontend development, backend technologies, and cloud computing.</p>
          <p>I enjoy building responsive web applications, developing practical solutions, and exploring emerging technologies. I am continuously improving my technical skills through projects, internships, and hands-on learning.</p>
        </motion.div>
        <div className="grid grid-cols-2 gap-4">
          {hl.map((h) => <motion.div key={h} {...reveal} className="flex items-end rounded-2xl bg-pine p-6 text-xl font-bold text-cream">{h}</motion.div>)}
        </div>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section name="Skills" title="Technical Skills" tone="bg-pine/20">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(([cat, items]) => (
          <motion.div key={cat} {...reveal} whileHover={{ y: -6 }} className="rounded-2xl border border-cream/10 bg-forest p-6">
            <h3 className="mb-4 text-lg font-bold text-cream">{cat}</h3>
            <div className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="rounded-full bg-pine px-3 py-1 text-sm text-cream">{s}</span>)}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section name="Experience" title="Internship Experience">
      <ol className="relative ml-3 border-l-2 border-sage/50">
        {jobs.map((j) => (
          <motion.li key={j.org} {...reveal} className="mb-12 ml-8 last:mb-0">
            <span className="absolute -left-[9px] mt-2 h-4 w-4 rounded-full border-4 border-forest bg-sage" />
            <p className="text-sm font-semibold text-sage">{j.when}</p>
            <h3 className="text-2xl font-bold text-cream">{j.role}</h3>
            <p className="mb-3 font-medium text-white">{j.org}</p>
            <ul className="list-disc space-y-1 pl-5 text-cream/75">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}

function Projects() {
  return (
    <Section name="Projects" title="Featured Projects" tone="bg-pine/20">
      <div className="space-y-10">
        {projects.map((p, i) => {
          const Icon = p.icon === 'snow' ? Snowflake : Bus
          return (
            <motion.article key={p.title} {...reveal} className="group grid overflow-hidden rounded-3xl border border-cream/10 bg-forest lg:grid-cols-[1fr_1.4fr]">
              <div className={`relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br ${i ? 'from-sage/40 to-pine' : 'from-pine to-sage/30'}`}>
                <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden="true"><defs><pattern id={`g${i}`} width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#EBD2B8" strokeWidth="1" /></pattern></defs><rect width="100%" height="100%" fill={`url(#g${i})`} /></svg>
                <Icon className="relative h-24 w-24 text-cream transition duration-500 group-hover:scale-110" strokeWidth={1.2} />
              </div>
              <div className="p-7 md:p-10">
                <p className="text-sm font-semibold text-sage">{p.tag}</p>
                <h3 className="mt-2 text-2xl font-extrabold text-cream md:text-3xl">{p.title}</h3>
                <p className="mt-3 text-cream/75">{p.desc}</p>
                <ul className="mt-5 grid gap-x-6 gap-y-1.5 text-sm text-cream/80 sm:grid-cols-2">{p.feats.map((f) => <li key={f} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />{f}</li>)}</ul>
                <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="rounded-full border border-cream/25 px-3 py-1 text-xs text-cream">{t}</span>)}</div>
                <p className="mt-6 flex items-start gap-2 rounded-xl bg-cream px-4 py-3 text-sm font-bold text-forest"><Trophy className="mt-0.5 h-4 w-4 shrink-0" />{p.win}</p>
              </div>
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section name="Education" title="Education">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <motion.div key={e.title} {...reveal} className="rounded-2xl border border-cream/10 bg-pine/30 p-7">
            <GraduationCap className="mb-4 h-8 w-8 text-sage" />
            <p className="text-sm font-semibold text-sage">{e.when}</p>
            <h3 className="text-xl font-bold text-cream">{e.title}</h3>
            <p className="mt-1 text-cream/75">{e.school}</p>
            <p className="mt-3 font-bold text-white">{e.score}</p>
          </motion.div>
        ))}
      </div>
      <h3 className="mb-6 mt-20 text-3xl font-extrabold text-cream">Certifications</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map(([t, o]) => (
          <motion.div key={t} {...reveal} whileHover={{ y: -4 }} className="flex gap-4 rounded-2xl border border-cream/10 p-5">
            <Award className="h-6 w-6 shrink-0 text-sage" /><div><p className="font-semibold text-cream">{t}</p><p className="text-sm text-cream/60">{o}</p></div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [err, setErr] = useState({})
  const [status, setStatus] = useState(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    const v = {}
    if (f.name.trim().length < 2) v.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) v.email = 'Enter a valid email address.'
    if (f.subject.trim().length < 3) v.subject = 'Enter a subject.'
    if (f.message.trim().length < 10) v.message = 'Write at least 10 characters.'
    setErr(v)
    if (Object.keys(v).length) return
    const key = import.meta.env.VITE_WEB3FORMS_KEY
    if (!key) return setStatus({ ok: false, msg: 'The form is not configured yet. Email me directly at ' + profile.email + '.' })
    setStatus({ ok: null, msg: 'Sending…' })
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ access_key: key, ...f }) })
      const d = await r.json()
      if (!d.success) throw new Error()
      setStatus({ ok: true, msg: 'Message sent. I will reply soon.' })
      setF({ name: '', email: '', subject: '', message: '' })
    } catch { setStatus({ ok: false, msg: 'Message failed to send. Try again or email me directly.' }) }
  }
  const field = 'w-full rounded-xl border border-cream/20 bg-forest px-4 py-3 text-cream placeholder:text-cream/40 focus:border-sage'
  const links = [[Mail, profile.email, `mailto:${profile.email}`], [Phone, profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`], [Github, 'GitHub profile', profile.github], [Linkedin, 'LinkedIn profile', profile.linkedin]]
  return (
    <Section name="Contact" title="Let's Build Something Great Together" tone="bg-pine/20">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-lg text-cream/75">I'm always interested in connecting with developers, recruiters, and people working on exciting technology projects. Feel free to reach out for internship opportunities, collaborations, or professional discussions.</p>
          <ul className="mt-8 space-y-4">
            {links.map(([I, t, h]) => <li key={t}><a href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex items-center gap-3 break-all font-medium text-cream hover:text-sage"><I className="h-5 w-5 shrink-0 text-sage" />{t}</a></li>)}
          </ul>
        </div>
        <form onSubmit={submit} noValidate className="space-y-4">
          {[['name', 'Name', 'text'], ['email', 'Email', 'email'], ['subject', 'Subject', 'text']].map(([k, l, t]) => (
            <div key={k}><label htmlFor={k} className="mb-1 block text-sm font-semibold">{l}</label>
              <input id={k} type={t} value={f[k]} onChange={set(k)} className={field} aria-invalid={!!err[k]} />
              {err[k] && <p className="mt-1 text-sm text-red-300" role="alert">{err[k]}</p>}</div>
          ))}
          <div><label htmlFor="message" className="mb-1 block text-sm font-semibold">Message</label>
            <textarea id="message" rows="5" value={f.message} onChange={set('message')} className={field} aria-invalid={!!err.message} />
            {err.message && <p className="mt-1 text-sm text-red-300" role="alert">{err.message}</p>}</div>
          <button className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 font-bold text-forest transition hover:bg-white"><Send className="h-4 w-4" /> Send Message</button>
          {status && <p role="status" className={`text-sm font-medium ${status.ok ? 'text-sage' : status.ok === false ? 'text-red-300' : 'text-cream/70'}`}>{status.msg}</p>}
        </form>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-cream/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm md:flex-row md:px-8">
        <div><p className="font-bold text-cream">Sashwanth V R</p><p className="text-cream/60">Software Developer</p></div>
        <div className="flex gap-5">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github className="h-5 w-5" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail className="h-5 w-5" /></a>
        </div>
        <p className="text-center text-cream/60">Designed & Developed by Sashwanth V R. © {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (<><Navbar /><main><Hero /><About /><Skills /><Experience /><Projects /><Education /><Contact /></main><Footer /></>)
}
