import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, ChevronDown,
  Code2, Download, ExternalLink, FileText, Github, Globe2, Layers3, Linkedin,
  Mail, MapPin, Menu, MessageCircle, Phone, Send, Sparkles, X, Zap
} from 'lucide-react';
import './styles.css';

const skills = [
  { title: 'SAP Technologies', items: ['SAP UI5', 'SAP Fiori', 'Fiori Elements', 'SAP BTP', 'SAP BAS', 'SAP Web IDE'] },
  { title: 'Fiori Elements', items: ['List Report', 'Object Page', 'CDS Annotations', 'SmartTable', 'SmartFilterBar', 'SmartForm', 'Value Help Dialogs'] },
  { title: 'Data & Integration', items: ['OData v2/v4', 'Model Binding', 'CRUD Operations', 'Batch Processing', 'Backend Call Optimization'] },
  { title: 'Programming', items: ['JavaScript', 'HTML5', 'CSS3', 'MVC Architecture'] },
  { title: 'Development Tools', items: ['SAP BAS', 'SAP Web IDE', 'VS Code', 'Git'] },
  { title: 'Additional Skills', items: ['Client-side Validation', 'Formatters & Events', 'Excel Upload', 'Approval Workflows', 'Performance Tuning', 'AI-assisted UX'] },
];

const projects = [
  {
    number: '01', name: 'Eshipjet.ai', client: 'Eshipjet.ai', role: 'SAP Fiori Consultant',
    category: 'Logistics · Shipment Management',
    description: 'A shipment management application supporting domestic and international shipping, master data, courier integrations, and AI-assisted shipment queries.',
    tags: ['SAP UI5', 'SAP Fiori', 'JavaScript', 'OData', 'SAP GUI'],
    highlights: ['Address Book, Locations and Catalogs for master data management', 'Courier integrations with FedEx, UPS and DHL', 'Scan and Ship workflow for faster shipment processing', 'Shipper Copilot for natural-language shipment queries', 'Validation to prevent duplicate delivery numbers and optimized OData retrieval'],
    icon: 'ship'
  },
  // {
  //   number: '02', name: 'Shipper Co-Pilot', client: 'Drive Medical', role: 'BTP Developer',
  //   category: 'Enterprise · Employee Management',
  //   description: 'An SAP Fiori-based employee management application on SAP BTP, using MVC architecture and OData model binding.',
  //   tags: ['SAP BTP', 'SAP UI5', 'Fiori Elements', 'OData', 'JavaScript'],
  //   highlights: ['Developed responsive Freestyle UI5 and Fiori Elements screens', 'Implemented OData CRUD operations', 'Built Excel upload UI with validation and error feedback', 'Used SmartTable, SmartFilterBar and SmartForm controls', 'Added client-side validation, formatters and event handling'],
  //   icon: 'people'
  // },
  {
    number: '02', name: 'SmartOps for Healthcare', client: 'Mindray', role: 'SAP Technical Consultant',
    category: 'Healthcare · Operations',
    description: 'A SAP Fiori single-page application for healthcare operations with List Report patterns, annotations, search and filtering.',
    tags: ['SAP Fiori', 'SAP UI5', 'JavaScript', 'CDS Annotations', 'OData'],
    highlights: ['Developed responsive SAP UI5/Fiori application screens', 'Implemented List Report applications using UI annotations', 'Configured Smart Controls and OData-bound views', 'Improved search, filters, layouts and screen responsiveness'],
    icon: 'health'
  },
  {
    number: '03', name: 'Procurement & Vendor Portal', client: 'Unilever', role: 'SAP UI5 Developer',
    category: 'Enterprise · Procurement',
    description: 'A centralized procurement and vendor management portal supporting vendor onboarding, purchase orders, approvals and contract tracking.',
    tags: ['SAP Fiori Elements', 'SAP UI5', 'Smart Controls', 'OData', 'JavaScript'],
    highlights: ['Built List Report and Object Page apps using CDS annotations', 'Implemented SmartTable, SmartFilterBar and Value Help Dialogs', 'Supported multi-stage vendor onboarding and approval status tracking', 'Implemented CRUD operations and data consistency checks', 'Optimized OData queries and reduced unnecessary backend calls'],
    icon: 'procurement'
  },
];

const IconMark = ({ type }) => {
  if (type === 'ship') return <Globe2 size={23}/>;
  if (type === 'people') return <BriefcaseBusiness size={23}/>;
  if (type === 'health') return <Sparkles size={23}/>;
  return <Layers3 size={23}/>;
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const email = 'thotaumesh25@gmail.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Umesh Thota home">
          <span className="brand-mark">UT<span></span></span>
          <span className="brand-copy"><b>UMESH THOTA</b><small>SAP UI5 / FIORI DEVELOPER</small></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {[['About','about'],['Skills','skills'],['Projects','projects'],['Experience','experience'],['Contact','contact']].map(([label, id]) =>
            <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          )}
          <a className="nav-resume" href="/Umesh-Thota-SAP-UI5-Fiori-Developer-Resume.pdf" download>
            <Download size={15}/> Resume
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot"/> OPEN TO THE RIGHT OPPORTUNITY</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Umesh <span>Thota.</span></h1>
            <h2>SAP UI5 / Fiori <em>Developer</em></h2>
            <p className="hero-description">I build thoughtful, enterprise-ready SAP Fiori experiences — from responsive UI5 applications and Fiori Elements to OData-powered workflows.</p>
            <div className="hero-meta">
              <span><MapPin size={16}/> Hyderabad, India</span>
              <span><BriefcaseBusiness size={16}/> 2 years 4 months experience</span>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17}/></a>
              <a className="button button-ghost" href="/Umesh-Thota-SAP-UI5-Fiori-Developer-Resume.pdf" download><Download size={17}/> Download CV</a>
            </div>
            <div className="social-row">
              <a href="mailto:thotaumesh25@gmail.com" aria-label="Email Umesh"><Mail size={17}/><span>Email</span></a>
              <a href="tel:+917093329690" aria-label="Call Umesh"><Phone size={17}/><span>Call me</span></a>
              <span className="social-note"><span className="tiny-dot"/> Available for conversations</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-backdrop"/>
            <div className="portrait-frame">
              <img src="/Umesh.jpeg" alt="Portrait of Umesh Thota" />
              <div className="portrait-gradient"/>
            </div>
            <div className="floating-card card-top"><span className="float-icon"><Code2 size={18}/></span><span><b>SAP UI5 / Fiori</b><small>Frontend development</small></span></div>
            <div className="floating-card card-bottom"><span className="float-icon float-green"><Check size={18}/></span><span><b>Business-focused UI</b><small>Responsive · Maintainable</small></span></div>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="hero-index">PORTFOLIO <span>2026</span></div>
          </div>
          <a href="#about" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={15}/></span> SCROLL TO DISCOVER</a>
        </section>

        <section className="intro-strip">
          <div className="strip-inner">
            <div><span className="strip-number">03</span><span className="strip-label">PROJECTS IN PROFILE</span></div>
            <div><span className="strip-number">UI5</span><span className="strip-label">SAP UI TECHNOLOGY</span></div>
            <div><span className="strip-number">OData</span><span className="strip-label">DATA INTEGRATION</span></div>
            <div><span className="strip-number">BTP</span><span className="strip-label">CLOUD PLATFORM</span></div>
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading"><span className="section-kicker">01 / ABOUT ME</span><h2>Building useful interfaces<br/><span>for real business needs.</span></h2></div>
          <div className="about-grid">
            <div className="about-lead"><p className="large-copy">I’m a SAP UI5 / Fiori Developer who turns complex business processes into clear, dependable user experiences.</p><p>My experience spans shipment management, healthcare operations, employee management, and procurement workflows. I work with cross-functional teams to build responsive applications, connect OData services, and improve everyday user journeys.</p><a href="#contact" className="text-link">Let’s discuss an opportunity <ArrowUpRight size={16}/></a></div>
            <div className="about-detail-grid">
              <article className="detail-card"><span className="detail-icon"><Layers3 size={20}/></span><h3>Enterprise UI</h3><p>Freestyle UI5, Fiori Elements, List Reports and Object Pages.</p></article>
              <article className="detail-card"><span className="detail-icon"><Zap size={20}/></span><h3>Reliable workflows</h3><p>CRUD operations, validation, Smart Controls and OData binding.</p></article>
              <article className="detail-card"><span className="detail-icon"><Code2 size={20}/></span><h3>Clean development</h3><p>MVC architecture, reusable patterns and JavaScript logic.</p></article>
              <article className="detail-card"><span className="detail-icon"><MessageCircle size={20}/></span><h3>Team collaboration</h3><p>Working with backend teams and stakeholders in agile environments.</p></article>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-heading heading-row"><div><span className="section-kicker">02 / TOOLKIT</span><h2>Skills & <span>technologies.</span></h2></div><p>A practical toolkit for building and improving SAP Fiori applications.</p></div>
          <div className="skills-grid">
            {skills.map((group, i) => <article className="skill-card" key={group.title}>
              <div className="skill-card-head"><span className="skill-index">0{i+1}</span><h3>{group.title}</h3></div>
              <div className="tag-list">{group.items.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading heading-row"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Projects with <span>purpose.</span></h2></div><p>Selected work across logistics, healthcare, employee services, and procurement.</p></div>
          <div className="projects-grid">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className={`project-art art-${project.number}`}>
                <div className="art-topline"><span>CASE STUDY / {project.number}</span><span className="art-dot"/></div>
                <div className="art-icon"><IconMark type={project.icon}/></div>
                <div className="art-lines"><i/><i/><i/></div>
                <div className="art-bottomline"><span>{project.category}</span><span>UI5 + FIORI</span></div>
              </div>
              <div className="project-content">
                <div className="project-meta"><span>{project.client}</span><span>{project.role}</span></div>
                <h3>{project.name}</h3><p>{project.description}</p>
                <div className="tag-list project-tags">{project.tags.map(tag => <span className="skill-tag" key={tag}>{tag}</span>)}</div>
                <button className="project-link" onClick={() => setActiveProject(project)}>View project details <ArrowUpRight size={16}/></button>
              </div>
            </article>)}
          </div>
        </section>

        <section className="experience-band" id="experience">
          <div className="section-wrap experience-inner">
            <div><span className="section-kicker">04 / EXPERIENCE</span><h2>Experience that connects<br/><span>technology to outcomes.</span></h2></div>
            <div className="timeline">
              <div className="timeline-dot"/>
             <div className="timeline-content">
  <div className="timeline-date">JUNE 2024 — OCTOBER 2026</div>

  <h3>SAP UI5 / Fiori Developer</h3>

  <p className="company">
    MapTechnos (renamed to ProMap Intelligence)
  </p>

  <ul>
    <li>
      Developed enterprise-grade SAP UI5 and Fiori Elements applications
      using JavaScript, OData, and SAP BTP.
    </li>
    <li>
      Built Fiori Elements List Report and Object Page applications
      using CDS annotations and Smart Controls.
    </li>
    <li>
      Implemented CRUD operations, OData model binding, validations,
      and error handling.
    </li>
    <li>
      Integrated FedEx, UPS, and DHL courier APIs for shipment management.
    </li>
    <li>
      Developed Scan and Ship workflows and AI-powered Shipper Copilot.
    </li>
    <li>
      Optimized application performance through OData batch processing
      and reduced backend calls.
    </li>
  </ul>
</div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block education-block">
          <div className="section-heading"><span className="section-kicker">05 / EDUCATION</span><h2>Learning as a <span>foundation.</span></h2></div>
          <div className="education-card"><div className="education-icon"><FileText size={23}/></div><div><h3>Bachelor of Technology</h3><p>Electrical and Electronics Engineering · Sree Dattha Group of Institutions</p><span>Hyderabad, India · 2022</span></div><span className="education-badge">B.Tech</span></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow"/>
          <div className="section-wrap contact-inner">
            <span className="section-kicker">06 / LET’S CONNECT</span>
            <h2>Have a project or role<br/>in mind? <span>Let’s talk.</span></h2>
            <p>I’m open to conversations about SAP UI5 / Fiori development opportunities and projects.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:thotaumesh25@gmail.com?subject=SAP%20UI5%20%2F%20Fiori%20Opportunity"><Mail size={17}/> Email me <ArrowUpRight size={16}/></a>
              <a className="button button-light-ghost" href="tel:+917093329690"><Phone size={17}/> +91 70933 29690</a>
              <button className="button button-light-ghost" onClick={copyEmail}>{copiedEmail ? <Check size={17}/> : <FileText size={17}/>} {copiedEmail ? 'Email copied' : 'Copy email'}</button>
            </div>
            <div className="contact-bottom"><span><MapPin size={15}/> Hyderabad, India</span><a href="/Umesh-Thota-SAP-UI5-Fiori-Developer-Resume.pdf" download><Download size={15}/> Download resume (PDF)</a></div>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">UT<span>.</span></span><span className="brand-copy"><b>UMESH THOTA</b><small>SAP UI5 / FIORI DEVELOPER</small></span></a><span>Designed with care · © {new Date().getFullYear()} Umesh Thota</span><a href="#home" className="back-top">Back to top ↑</a></footer>

      {activeProject && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setActiveProject(null); }}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project details"><X size={20}/></button>
          <span className="section-kicker">PROJECT / {activeProject.number}</span>
          <p className="modal-client">{activeProject.client} · {activeProject.role}</p>
          <h2 id="modal-title">{activeProject.name}</h2><p className="modal-description">{activeProject.description}</p>
          <h3>Key contributions</h3><ul className="modal-list">{activeProject.highlights.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>
          <div className="tag-list modal-tags">{activeProject.tags.map(tag => <span className="skill-tag" key={tag}>{tag}</span>)}</div>
          <a className="button button-primary modal-contact" href="mailto:thotaumesh25@gmail.com?subject=Question%20about%20your%20SAP%20Fiori%20portfolio">Discuss similar work <ArrowUpRight size={16}/></a>
        </section>
      </div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
