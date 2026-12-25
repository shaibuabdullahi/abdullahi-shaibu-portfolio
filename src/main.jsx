import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowUpRight, Menu, X, Code2, Database,
  MonitorSmartphone, FileSpreadsheet, Search, Layers3,
  Mail, MessageCircle, CheckCircle2, ExternalLink, Phone,
} from 'lucide-react';
import './styles.css';

const CONTACT = {
  email: 'shaibuabdullahi165@gmail.com',
  phoneDisplay: '+234 810 014 2045',
  phoneLink: '+2348100142045',
  whatsapp: '2348100142045'
};

const projects = [
  {
    number: '01', title: 'AIPSS — Student Support System', type: 'Completed project',
    description: 'A web-based academic support platform that brings student services, academic information and AI-assisted support into one place.',
    tags: ['React', 'JavaScript', 'Supabase', 'Vite'], image: '/images/aipss-dashboard.png',
    link: 'https://aipss-student-support-system.vercel.app/', linkLabel: 'Explore live application', featured: true
  },
  {
    number: '02', title: 'NovaTech — Business Website', type: 'Website concept',
    description: 'A concept for a responsive technology-business website, designed to communicate services clearly and make enquiries easy.',
    tags: ['HTML', 'CSS', 'JavaScript'], visual: 'novatech'
  },
  {
    number: '03', title: 'Insight Admin — Dashboard', type: 'UI concept',
    description: 'A proposed management dashboard concept for presenting business activity, key metrics and operational summaries.',
    tags: ['React', 'CSS', 'Data visualisation'], visual: 'insight'
  },
  {
    number: '04', title: 'StockPilot — Inventory System', type: 'Application concept',
    description: 'A proposed inventory-management concept for organising products, monitoring stock levels and reviewing sales activity.',
    tags: ['React', 'Supabase', 'Database design'], visual: 'stockpilot'
  },
  {
    number: '05', title: 'Business Spreadsheet Report', type: 'Sample concept',
    description: 'A proposed spreadsheet sample illustrating structured business data, calculations and clear reporting.',
    tags: ['Microsoft Excel', 'Reporting'], visual: 'spreadsheet'
  }
];

const skills = [
  { icon: Code2, title: 'Frontend development', items: 'HTML · CSS · JavaScript · React' },
  { icon: Database, title: 'Database integration', items: 'Supabase · Data operations · API integration' },
  { icon: FileSpreadsheet, title: 'Productivity tools', items: 'Microsoft Word · Excel · PowerPoint' },
  { icon: Search, title: 'Digital support', items: 'Data entry · Online research · Documentation' }
];

function BrandMark({ small = false }) {
  return <span className={`brand-mark${small ? ' brand-mark-small' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 48 48" role="img">
      <path d="M8 34 19 12h8l-5 10h11l-5 12h-8l3-7h-6l-4 7Z" fill="currentColor" opacity=".98" />
      <path d="M29 13h9v7h-5v4h5v11h-9v-6h4v-2h-4Z" fill="currentColor" opacity=".72" />
      <path d="M5 39c8 4 27 3 38-7" fill="none" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
    <b>AS</b>
  </span>;
}

function ConceptVisual({ kind }) {
  if (kind === 'spreadsheet') return <div className="concept spreadsheet" aria-label="Illustrative spreadsheet report concept"><div className="sheet-toolbar">Workbook · Business report</div><div className="sheet-grid">{Array.from({ length: 35 }, (_, i) => <i key={i} />)}</div><div className="sheet-chart"><span /><span /><span /><span /><span /></div></div>;
  return <div className={`concept ${kind}`} aria-label={`${kind} interface concept`}>
    <div className="concept-top"><b>{kind === 'novatech' ? <>NOVA<span>TECH</span></> : kind === 'insight' ? 'insight.' : 'StockPilot'}</b><small>Overview　 Services　 Contact</small></div>
    {kind === 'novatech' ? <><div className="concept-copy"><small>TECHNOLOGY THAT MOVES YOU</small><strong>Solutions for a more connected world.</strong><i /></div><div className="concept-orb" /></> : kind === 'insight' ? <><div className="mini-stats"><i /><i /><i /></div><div className="mini-chart"><span /><span /><span /><span /><span /><span /></div></> : <><div className="stock-row"><i /><b /><em /></div><div className="stock-row"><i /><b /><em /></div><div className="stock-row"><i /><b /><em /></div><div className="stock-row"><i /><b /><em /></div></>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Services', '#services'], ['Projects', '#projects']];
  const closeMenu = () => setMenuOpen(false);
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Portfolio project enquiry')}`;
  const whatsapp = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Abdullahi, I visited your portfolio and would like to discuss a project.")}`;

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Abdullahi Shaibu home"><BrandMark /><b>Abdullahi Shaibu</b></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav id="primary-navigation" className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></a></nav>
    </header>

    <main id="main">
      <section className="hero dark-section" id="home">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow light-eyebrow"><span className="status-dot" /> PERSONAL PORTFOLIO · 2027</div>
            <h1>Building digital experiences <span>that work.</span></h1>
            <p className="hero-lead">Hello, I'm <strong>Abdullahi Shaibu</strong> — a frontend developer building responsive websites, React interfaces and practical digital solutions.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-ghost" href="#contact">Get in touch</a></div>
            <div className="hero-note"><span /> Open to suitable projects and opportunities.</div>
          </div>
          <div className="hero-photo-wrap"><div className="photo-frame"><img src="/images/abdullahi-shaibu.jpg" alt="Professional portrait of Abdullahi Shaibu" fetchPriority="high" /></div><div className="photo-caption"><BrandMark small/><div><b>Abdullahi Shaibu</b><small>Frontend Developer</small></div><Code2 size={19}/></div></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="intro-strip"><div className="container intro-inner"><p>Focused on building useful, accessible and user-friendly digital experiences.</p><div><span>WEB DEVELOPMENT</span><i /> <span>REACT</span><i /> <span>DIGITAL SOLUTIONS</span></div></div></section>

      <section className="section about-section" id="about"><div className="container about-grid"><div><div className="eyebrow">01 / ABOUT</div><h2>Curious about technology.<br/><span>Driven to build.</span></h2></div><div className="about-copy"><p className="large-copy">I enjoy turning ideas into useful digital experiences.</p><p>I'm Abdullahi Shaibu, a frontend developer focused on building responsive websites and practical web solutions. I work with HTML, CSS, JavaScript and React, and have experience connecting web applications to databases.</p><p>I learn by building, improving through feedback and paying attention to the details that make digital products easier to use.</p><a className="text-link" href="#projects">See what I've been building <ArrowUpRight size={16}/></a></div></div></section>

      <section className="section skills-section" id="skills"><div className="container"><div className="section-heading"><div><div className="eyebrow">02 / CAPABILITIES</div><h2>Tools I work with.</h2></div><p>A growing toolkit for building websites, applications and useful digital services.</p></div><div className="skill-grid">{skills.map(({ icon: Icon, title, items }) => <article className="skill-card" key={title}><div className="icon-box"><Icon size={22}/></div><h3>{title}</h3><p>{items}</p></article>)}</div></div></section>

      <section className="section services-section dark-section" id="services"><div className="container"><div className="section-heading"><div><div className="eyebrow light-eyebrow">03 / WHAT I DO</div><h2>Ways I can help.</h2></div><p>Practical services for individuals, small businesses and teams.</p></div><div className="service-grid"><article><MonitorSmartphone/><span>01</span><h3>Website development</h3><p>Responsive websites that present your business clearly and work across devices.</p></article><article><Code2/><span>02</span><h3>React frontend</h3><p>Interactive user interfaces and frontend experiences for web applications.</p></article><article><Database/><span>03</span><h3>Database integration</h3><p>Connecting web interfaces to databases and application services.</p></article><article><Layers3/><span>04</span><h3>Digital & office support</h3><p>Document preparation, spreadsheet formatting, data entry and online research.</p></article></div></div></section>

      <section className="section projects-section" id="projects"><div className="container"><div className="section-heading projects-heading"><div><div className="eyebrow">04 / SELECTED WORK</div><h2>Projects & explorations.</h2></div><p>Completed work alongside clearly labelled concepts that show the kinds of solutions I'm interested in building.</p></div><div className="project-grid">{projects.map(project => <article className={`project-card ${project.featured ? 'featured' : ''}`} key={project.number}><div className="project-image">{project.image ? <img src={project.image} alt="Actual AIPSS student support system student dashboard screenshot" loading="lazy" /> : <ConceptVisual kind={project.visual}/>}<span className={project.featured ? 'project-status live' : 'project-status'}>{project.type}</span></div><div className="project-info"><div className="project-number">PROJECT {project.number}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.link ? <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={15}/></a> : <span className="concept-note">Concept showcase — not presented as completed client work</span>}</div></article>)}</div><p className="project-disclaimer">Concept visuals are illustrative explorations. They are not live products or completed client engagements.</p></div></section>

      <section className="process-section"><div className="container process-grid"><div><div className="eyebrow light-eyebrow">05 / MY APPROACH</div><h2>Thoughtful work.<br/><span>Clear process.</span></h2><p className="process-intro">A simple, collaborative approach from the first conversation to delivery.</p></div><div className="process-list"><article><b>01</b><div><h3>Understand</h3><p>Clarify the goal, audience and requirements.</p></div><CheckCircle2/></article><article><b>02</b><div><h3>Plan</h3><p>Agree on the scope, structure and direction.</p></div><CheckCircle2/></article><article><b>03</b><div><h3>Build & test</h3><p>Develop the solution and check the experience across devices.</p></div><CheckCircle2/></article><article><b>04</b><div><h3>Deliver</h3><p>Present the finished work and provide agreed handover support.</p></div><CheckCircle2/></article></div></div></section>

      <section className="contact-section" id="contact"><div className="container contact-inner"><div className="eyebrow">06 / GET IN TOUCH</div><h2>Have an idea?<br/><span>Let's make it useful.</span></h2><p>Have a website or digital project in mind? Contact me by email, phone or WhatsApp. I'll be happy to hear what you're working on.</p><div className="contact-grid">
        <a className="contact-card" href={mailto}><span className="contact-icon"><Mail/></span><span><small>EMAIL</small><b>{CONTACT.email}</b></span><ArrowUpRight className="contact-arrow"/></a>
        <a className="contact-card" href={`tel:${CONTACT.phoneLink}`}><span className="contact-icon"><Phone/></span><span><small>PHONE</small><b>{CONTACT.phoneDisplay}</b></span><ArrowUpRight className="contact-arrow"/></a>
        <a className="contact-card whatsapp-card" href={whatsapp} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle/></span><span><small>WHATSAPP</small><b>Chat with me</b></span><ArrowUpRight className="contact-arrow"/></a>
      </div><div className="contact-actions"><a className="button button-primary" href={mailto}>Send an email <Mail size={17}/></a><a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp <MessageCircle size={17}/></a></div></div></section>
    </main>

    <footer className="footer"><div className="container footer-inner"><a className="brand footer-brand" href="#home"><BrandMark small/><b>Abdullahi Shaibu</b></a><p>Frontend Developer · Digital Solutions</p><div className="footer-contact"><a href={mailto}>{CONTACT.email}</a><span>·</span><a href={`tel:${CONTACT.phoneLink}`}>{CONTACT.phoneDisplay}</a></div><div className="footer-bottom"><small>© {new Date().getFullYear()} Abdullahi Shaibu. All rights reserved.</small><a href="#home">Back to top ↑</a></div></div></footer>
    <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contact Abdullahi on WhatsApp"><MessageCircle size={23}/><span>WhatsApp</span></a>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
