import { useEffect, useRef, useState } from 'react'
import './index.css'
import whatsapp from '../assets/icones/WhatsApp.png'
import instagram from '../assets/icones/Instagram.png'

const siteUrl = 'https://elghub.com.br'
const linkedinUrl = 'https://www.linkedin.com/in/elquechim-de-sousa-202a67217'

const projects = [
  { image: '/dashboard-financeiro.png', title: 'Dashboard Financeiro', description: 'Interface para acompanhar receitas, despesas e visualizar a movimentação financeira.', href: '/dashboard' },
  { image: '/tasks.png', title: 'App de Tarefas', description: 'Aplicação para organizar atividades e manter o foco nas prioridades do dia.', href: '/tasks' },
  { image: '/eletric.png', title: 'Sala de Elétrica', description: 'Espaço interativo para planejar circuitos e explorar componentes elétricos.', href: '/eletric' },
]

const stacks = [
  { title: 'Frontend', items: 'React · Next.js · TypeScript · JavaScript · HTML · CSS' },
  { title: 'Backend', items: 'Node.js · Express · APIs REST' },
  { title: 'Banco de dados', items: 'Supabase · MySQL' },
  { title: 'Ferramentas / DevOps', items: 'Vercel · npm' },
]

function Home() {
  const homeRef = useRef<HTMLElement>(null)
  const lightRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const home = homeRef.current
    const light = lightRef.current
    if (!home || !light) return
    const handleMouseMove = (event: MouseEvent) => {
      const rect = home.getBoundingClientRect()
      light.style.left = `${event.clientX - rect.left}px`
      light.style.top = `${event.clientY - rect.top}px`
    }
    home.addEventListener('mousemove', handleMouseMove)
    return () => home.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const navLinks = <>
    <li><a href="#home" onClick={() => setMenuOpen(false)}>Início</a></li>
    <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projetos</a></li>
    <li><a href="#skills" onClick={() => setMenuOpen(false)}>Tecnologias</a></li>
    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contato</a></li>
  </>

  return <>
    <header className="header">
      <a className="logo" href={siteUrl} target="_blank" rel="noreferrer" aria-label="ELG Hub, abrir site">ELG HUB ↗</a>
      <nav aria-label="Navegação principal"><ul className="menu">{navLinks}<li><a className="nav-cta" href={siteUrl} target="_blank" rel="noreferrer">Conheça o ELG Hub ↗</a></li></ul></nav>
      <button className="hamburger" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
      {menuOpen && <nav className="mobile-nav" aria-label="Navegação móvel"><ul>{navLinks}<li><a href={siteUrl} target="_blank" rel="noreferrer">Conheça o ELG Hub ↗</a></li></ul></nav>}
    </header>

    <main>
      <section className="home" id="home" ref={homeRef}>
        <div className="light" ref={lightRef} />
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Desenvolvedor de software · Fullstack</p>
          <h1>Construo produtos digitais <span>do início ao deploy.</span></h1>
          <p className="hero-lede">Desenvolvimento web com visão de produto, arquitetura bem pensada e foco em resolver problemas reais.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Conheça meu trabalho <span>↓</span></a><a className="button button-quiet" href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
        </div>
        <article className="about">
          <p className="eyebrow">01 / Sobre mim</p>
          <h2>Da ideia à aplicação em produção.</h2>
          <p>Sou desenvolvedor Fullstack e trabalho na construção de aplicações web completas, da experiência do usuário à lógica de negócio e integração com dados.</p>
          <p>Valorizo arquitetura clara, interfaces responsivas e soluções sustentáveis. Gosto de acompanhar cada etapa do produto, da modelagem à publicação.</p>
        </article>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="section-heading"><div><p className="eyebrow">02 / Projeto em destaque</p><h2>ELG Hub</h2></div><p>SaaS em produção para gestão de projetos e assinaturas, com experiência para usuários e área administrativa dedicada.</p></div>
        <a className="live-saas-card" href={siteUrl} target="_blank" rel="noreferrer">
          <div className="live-saas-art" aria-hidden="true"><div className="live-saas-window"><div className="live-saas-bar"><span>ELG HUB</span><i>● ● ●</i></div><div className="live-saas-dashboard"><div className="live-saas-side"><b /><b /><b /><b /></div><div className="live-saas-main"><small>VISÃO GERAL</small><strong>Seus projetos, em um só lugar.</strong><div className="live-saas-stats"><i /><i /><i /></div><div className="live-saas-chart"><b /><b /><b /><b /><b /><b /><b /></div></div></div></div><span className="live-saas-orbit">↗</span></div>
          <div className="live-saas-copy"><span className="eyebrow"><span className="status-dot" /> SaaS em produção · Projeto principal</span><h3>Projetos e assinaturas <span>em um só lugar.</span></h3><p>Conheça a plataforma real, veja os fluxos de assinatura e explore a experiência do painel administrativo.</p><span className="live-saas-link">Acessar elghub.com.br <b>↗</b></span></div>
        </a>
        <div className="other-projects-heading"><p className="eyebrow">Outros projetos</p><p>Aplicações independentes e experimentos de interface.</p></div>
        <div className="project-list">{projects.map((project, index) => <article className="portfolio-card" key={project.title} style={{ animationDelay: `${index * 100}ms` }}>
          <a className="portfolio-card-image" href={project.href} aria-label={`Abrir ${project.title}`}><img src={project.image} alt={`Prévia do projeto ${project.title}`} loading="lazy" /><span className="portfolio-card-arrow">↗</span></a>
          <div className="portfolio-card-copy"><span className="eyebrow">Projeto 0{index + 1}</span><h3>{project.title}</h3><p>{project.description}</p><a className="text-link" href={project.href}>Explorar projeto ↗</a></div>
        </article>)}</div>
      </section>

      <section className="skills section-wrap" id="skills">
        <div className="section-heading"><div><p className="eyebrow">03 / Competências</p><h2>Stack tecnológica</h2></div><p>Ferramentas que aplico para projetar, construir e entregar aplicações web.</p></div>
        <div className="stack-grid">{stacks.map((stack, index) => <article className="stack-card" key={stack.title}><span className="stack-index">0{index + 1}</span><h3>{stack.title}</h3><p>{stack.items}</p></article>)}</div>
        <div className="skills-showcase"><div><p className="eyebrow">Como trabalho</p><p className="skills-note">Escolho as tecnologias de acordo com o contexto e os objetivos do produto, buscando equilíbrio entre clareza, manutenção e experiência de uso.</p></div><div className="cube-stage" aria-label="Cubo animado com tecnologias que utilizo"><div className="box-card"><div className="face front">React</div><div className="face back">MySQL</div><div className="face right">Node.js</div><div className="face left">TypeScript</div><div className="face top">CSS</div><div className="face bottom">HTML</div></div></div></div>
      </section>

      <section className="contact section-wrap" id="contact">
        <p className="eyebrow">04 / Contato</p><h2>Vamos conversar?</h2><p className="contact-lede">Estou aberto a oportunidades e projetos de desenvolvimento. Entre em contato pelo WhatsApp ou LinkedIn.</p>
        <a className="button button-primary" href="https://wa.me/5562993976071" target="_blank" rel="noreferrer">Fale comigo <img src={whatsapp} alt="" /></a>
        <div className="social-links"><a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a><a className="instagram-link" href="https://www.instagram.com/elg_dev" target="_blank" rel="noreferrer" aria-label="Acompanhe elg_dev no Instagram"><img src={instagram} alt="" /><span>Instagram <b>@elg_dev</b></span><span className="instagram-arrow" aria-hidden="true">↗</span></a></div>
      </section>
    </main>
    <footer className="footer"><a className="logo" href={siteUrl} target="_blank" rel="noreferrer">ELG HUB ↗</a><p>© {new Date().getFullYear()} · elghub.com.br</p></footer>
  </>
}

export default Home
