import React from 'react';
import { createRoot } from 'react-dom/client';
import { Github, Linkedin, Mail, MapPin, Phone, Code2, Database, Layers3, ExternalLink, Menu, X } from 'lucide-react';
import profile from './assets/saad-profile.webp';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';

const projects = [
  {
    number: '01', name: 'Replix', type: 'Hyperlocal Grocery Marketplace', period: 'Oct 2026 — Dec 2026',
    description: 'A hyperlocal marketplace where shoppers can order from multiple local shops in one cart, with same-day delivery and intelligent product alternatives.',
    stack: ['React.js', 'PostgreSQL', 'Python', 'Express.js', 'PostGIS'],
    points: ['Voice shopping lists in English and Hindi', 'Constraint-aware substitute recommendations', 'Shopper, seller and admin dashboards', 'Distance-based shop search and real-time order updates'],
    link: 'https://github.com/Saad9756/Replix', accent: 'mint'
  },
  {
    number: '02', name: 'Gaur Builders', type: 'Real Estate Management System', period: 'Nov 2026 — Dec 2026',
    description: 'A full-stack real estate platform for browsing, searching and managing property listings, supported by secure APIs and an analytics dashboard.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    points: ['JWT authentication and role-based access', 'Property management with advanced filters', 'Inquiry tracking and email password reset', 'Admin analytics dashboard with Recharts'],
    link: 'https://github.com/Saad9756/Gaur-Builders-Real-Estate-Management-System', accent: 'blue'
  },
  {
    number: '03', name: 'Smart Village Dashboard', type: 'Village Management Platform', period: 'Feb 2026 — Apr 2026',
    description: 'A MERN-based platform supporting agriculture, water management and healthcare through data dashboards and an AI-powered assistant.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js'],
    points: ['JWT authentication with Admin and User roles', 'Analytics dashboards for village development', 'Search, filters, notifications and reports', 'AI assistant and complete CRUD workflows'],
    link: 'https://github.com/Saad9756/Smart-Village-Dashboard-', accent: 'violet'
  },
  {
    number: '04', name: 'AgroConnect', type: 'Smart Agriculture Platform', period: 'Agriculture & Web Development',
    description: 'A responsive agriculture information platform that brings crop planning, fertilizer guidance, irrigation support, weather information and mandi price exploration together for farmers.',
    stack: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
    points: ['Crop directory with seasonal and growing information', 'Fertilizer guidance and irrigation planning pages', 'Weather lookup and crop calendar', 'Dashboard, contact form and state-wise mandi price exploration'],
    link: '/projects/agroconnect/index.html', linkLabel: 'Open project demo', accent: 'green'
  }
];

const skillGroups = [
  { icon: Code2, title: 'Languages', items: ['JavaScript', 'Python', 'PHP', 'SQL', 'C', 'C++'] },
  { icon: Layers3, title: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { icon: Code2, title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'] },
  { icon: Database, title: 'Databases & Tools', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Git', 'GitHub', 'VS Code', 'Canva'] }
];

const certificates = [
  { name: 'Open-source Web Application Development', issuer: 'Centre for Professional Enhancement, LPU', date: 'August 2026' },
  { name: 'Comprehensive Course on Aptitude and Logical Reasoning', issuer: 'Lovely Professional University', date: 'April 2026' },
  { name: 'Introduction to SQL', issuer: 'Simplilearn', date: 'March 2026' }
];

const links = ['About', 'Skills', 'Projects', 'Education', 'Contact'];
const filters = ['All', 'React.js', 'Node.js', 'MongoDB', 'JavaScript'];
const education = [
  ['2025 – 2027', 'Master of Computer Applications', 'Lovely Professional University, Jalandhar, Punjab', 'CGPA 7.09'],
  ['2022 – 2025', 'Bachelor of Computer Applications', 'Maa Shakumbari University, Saharanpur', '58.94%'],
  ['2019 – 2021', '12th, Science', 'Maples Academy, Saharanpur', '61.40%'],
  ['2018 – 2019', '10th, Science', 'Maples Academy, Saharanpur', '67.60%']
];
const github = 'https://github.com/Saad9756';
const linkedin = 'https://linkedin.com/in/mohdsaad9756/';
const mail = 'mailto:saadgufran068@gmail.com';

function Header() {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState('');
  React.useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return <nav className="navbar navbar-expand-md sticky-top site-nav"><div className="container">
    <a className="navbar-brand brand" href="#home">Mohd Saad</a>
    <button className="navbar-toggler" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}><ul className="navbar-nav ms-auto">
      {links.map(x => <li className="nav-item" key={x}><a className={`nav-link ${active === x.toLowerCase() ? 'active' : ''}`} href={`#${x.toLowerCase()}`} onClick={() => setOpen(false)}>{x}</a></li>)}
    </ul></div>
  </div></nav>;
}

const Heading = ({ title, text }) => <div className="row align-items-end mb-5 g-3"><div className="col-lg-7"><h2 className="title m-0">{title}</h2></div><p className="col-lg-5 muted m-0">{text}</p></div>;
const Tags = ({ items }) => <div className="d-flex flex-wrap gap-2">{items.map(x => <span className="badge tag" key={x}>{x}</span>)}</div>;

function Projects() {
  const [filter, setFilter] = React.useState('All');
  const shown = projects.filter(p => filter === 'All' || p.stack.includes(filter));
  return <section className="block alt" id="projects"><div className="container">
    <Heading title="Projects" text="Applications I’ve built, the problems they address and the tools behind them."/>
    <div className="nav nav-pills gap-2 mb-4" role="group" aria-label="Filter projects by technology">{filters.map(f => <button key={f} type="button" className={`nav-link ${f === filter ? 'active' : ''}`} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <div className="row g-4">{shown.map(p => <div className="col-lg-6" key={p.name}><article className={`card h-100 panel project ${p.accent}`}><div className="card-body p-4 d-flex flex-column">
      <p className="small muted mb-2">{p.type}<br/>{p.period}</p>
      <h3 className="h4">{p.name}</h3><p className="muted">{p.description}</p>
      <ul className="small ps-3 mb-4">{p.points.map(x => <li className="mb-1" key={x}>{x}</li>)}</ul>
      <div className="mt-auto"><Tags items={p.stack}/><a className="btn btn-outline-primary mt-4" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel || 'View GitHub repository'} <ExternalLink size={15}/></a></div>
    </div></article></div>)}</div>
  </div></section>;
}

function App() {
  return <><Header/><main>
    <section className="hero" id="home"><div className="container"><div className="row align-items-center g-5">
      <div className="col-lg-7 order-2 order-lg-1">
        <p className="available"><span className="status-dot"/> Available for internship opportunities</p>
        <h1>Mohd Saad</h1><p className="role">Full Stack Developer</p>
        <p className="muted lead-text">I build responsive, user-focused web applications and turn ideas into useful digital experiences. Currently pursuing my MCA and growing as a full stack developer.</p>
        <div className="d-flex flex-wrap gap-3 mt-4"><a className="btn btn-primary btn-lg" href="#projects">Explore my work</a><a className="btn btn-outline-light btn-lg" href="#contact">Get in touch</a><a className="btn btn-outline-primary btn-lg" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={20}/> LinkedIn</a></div>
        <div className="d-flex gap-4 mt-4 social"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={mail} aria-label="Email"><Mail/></a></div>
      </div>
      <div className="col-lg-5 order-1 order-lg-2 text-center"><img className="portrait img-fluid" src={profile} alt="Portrait of Mohd Saad" fetchPriority="high"/></div>
    </div></div></section>

    <section className="block" id="about"><div className="container">
      <Heading title="About me" text="Clean interfaces, reliable backends and real-world problems solved through code."/>
      <div className="row g-4"><div className="col-lg-8"><div className="card panel h-100"><div className="card-body p-4">
        <p>I’m an MCA student at Lovely Professional University with a strong interest in full stack web development. I work with modern JavaScript technologies and enjoy building applications that are responsive, practical and easy to use.</p>
        <p>From a hyperlocal grocery marketplace to a real estate management platform, my projects help me explore how thoughtful software can solve everyday challenges.</p>
        <p className="muted m-0"><MapPin size={16}/> Saharanpur, Uttar Pradesh, India</p></div></div></div>
        <div className="col-lg-4"><div className="row g-4 h-100">{[[projects.length, 'Featured projects'], ['2027', 'MCA graduation year']].map(([n, l]) => <div className="col-6 col-lg-12" key={l}><div className="card panel h-100 justify-content-center p-4"><strong className="stat">{n}</strong><span className="muted">{l}</span></div></div>)}</div></div></div>
    </div></section>

    <section className="block" id="skills"><div className="container">
      <Heading title="My toolkit" text="Technologies and tools I use to design, develop and ship web applications."/>
      <div className="row g-4">{skillGroups.map(({ icon: Icon, title, items }) => <div className="col-sm-6 col-lg-3" key={title}><div className="card panel lift h-100"><div className="card-body p-4"><div className="icon mb-3"><Icon size={22}/></div><h3 className="h6 mb-3">{title}</h3><Tags items={items}/></div></div></div>)}</div>
    </div></section>

    <Projects/>

    <section className="block" id="education"><div className="container">
      <Heading title="Education and certificates" text="A foundation built through formal study and continuous learning."/>
      <div className="row g-5"><div className="col-lg-6"><div className="timeline">{education.map(([date, degree, place, score]) => <article key={degree}><p className="small accent mb-1">{date}</p><h3 className="h5">{degree}</h3><p className="muted mb-2">{place}</p><span className="badge tag">{score}</span></article>)}</div></div>
        <div className="col-lg-6"><div className="list-group">{certificates.map(c => <div className="list-group-item panel p-4" key={c.name}><h3 className="h6">{c.name}</h3><p className="small muted m-0">{c.issuer}<br/>{c.date}</p></div>)}</div></div></div>
    </div></section>

    <section className="block contact" id="contact"><div className="container text-center">
      <h2 className="title">Let’s build something great</h2>
      <p className="muted mx-auto contact-copy">I’m interested in frontend and full stack developer internship opportunities. Feel free to reach out.</p>
      <a className="btn btn-primary btn-lg my-3" href={mail}>Say hello</a>
      <div className="d-flex flex-wrap justify-content-center gap-4 mt-4"><a href={mail}><Mail size={17}/> saadgufran068@gmail.com</a><a href="tel:+919756217570"><Phone size={17}/> +91 97562 17570</a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> linkedin.com/in/mohdsaad9756</a></div>
    </div></section>
  </main><footer className="container py-4 small muted text-center">Designed and built by Mohd Saad © {new Date().getFullYear()}</footer></>;
}

createRoot(document.getElementById('root')).render(<App/>);
