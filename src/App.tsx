import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from 'react';
import { HashRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ui } from './uiText';
import LanguageSwitch from './LanguageSwitch';
import { content, isLanguage, l, projects, type Language, type Project } from './content';
import heroSmall from './assets/hero-vinyl-small.webp';
import heroLarge from './assets/hero-vinyl-cutout.webp';
import resumeData from './resumeData.json';
import LineHeading from './LineHeading';
import { useScrollReveal } from './useScrollReveal';
import { rememberScrollPosition, getReloadPosition, restoreAfterLayout } from './scrollPosition';

const base = import.meta.env.BASE_URL;
const asset = (path: string) => `${base}${path.replace(/^\//, '')}`;
const { contacts } = resumeData;
const formEndpoint = __FORM_ENDPOINT__;

function Header({ language, setLanguage }: { language: Language; setLanguage: (value: Language) => void }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const { key } = useLocation();
  useEffect(() => { setOpen(false); }, [key]);
  useLayoutEffect(() => {
    if (!open) return;
    const wide = window.matchMedia('(min-width: 781px)');
    const closeOnResize = () => { if (wide.matches) setOpen(false); };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }
    };
    const stage = document.querySelector<HTMLElement>('.route-stage');
    stage?.setAttribute('inert', '');
    document.body.classList.add('menu-open');
    menu.current?.querySelector('a')?.focus({ preventScroll: true });
    wide.addEventListener('change', closeOnResize);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      wide.removeEventListener('change', closeOnResize);
      document.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('menu-open');
      stage?.removeAttribute('inert');
    };
  }, [open]);
  const nav = content.nav.map((item) => <Link key={item.id} to={`/?section=${item.id}`} onClick={() => setOpen(false)}>{l(item.label, language)}</Link>);
  return <>
    <header className="site-header" id="top">
      <div className="header-inner container">
        <Link className="brand" to="/" onClick={() => setOpen(false)}><strong>{l(content.name, language)}</strong><span>{l(content.role, language)}</span></Link>
        <nav className="desktop-nav" aria-label={ui.mainNav[language]}>{nav}</nav>
        <div className="header-actions">
          <LanguageSwitch language={language} onSelect={setLanguage} onOpen={() => setOpen(false)} />
          <Link className="resume-header" to="/resume">{ui.resume[language]}</Link>
          <button ref={trigger} className={`menu-button ${open ? 'is-open' : ''}`} type="button" aria-label={open ? ui.closeMenu[language] : ui.openMenu[language]} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
      </div>
    </header>
    <div ref={menu} className={`mobile-menu ${open ? 'is-open' : ''}`} id="mobile-menu" aria-hidden={!open}>
      <nav aria-label={ui.mobileNav[language]}>{nav}<Link to="/resume" onClick={() => setOpen(false)}>{ui.viewCv[language]}</Link></nav>
      <Link to="/?section=contacts" className="button button-orange" onClick={() => setOpen(false)}>{ui.discuss[language]} <Arrow /></Link>
      <div className="mobile-menu-links"><a href={contacts.telegramUrl} target="_blank" rel="noopener noreferrer">{contacts.telegram}</a><a href={`mailto:${contacts.email}`}>{contacts.email}</a></div>
    </div>
  </>;
}

function Arrow({ diagonal = true }: { diagonal?: boolean }) {
  if (!diagonal) return <span aria-hidden="true" className="arrow">↓</span>;
  return (
    <svg aria-hidden="true" className="arrow" width="1em" height="1em" viewBox="0 0 20 20" fill="none">
      <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function Hero({ language }: { language: Language }) {
  return <section className="hero" aria-labelledby="hero-heading"><div className="container hero-container">
    <div className="hero-content"><p className="hero-eyebrow">{l(content.hero.eyebrow, language)}</p><LineHeading as="h1" id="hero-heading">{l(content.hero.title, language)}</LineHeading><p className="hero-description">{l(content.hero.description, language)}</p></div>
    <picture className="hero-visual">
      <source media="(min-width: 701px)" srcSet={`${heroSmall} 864w, ${heroLarge} 1536w`} sizes="(max-width: 1100px) 720px, 640px" />
      <img src={heroSmall} width="1536" height="1024" alt={ui.vinyl[language]} />
    </picture>
    <div className="hero-actions"><Link className="button button-orange" to="/?section=contacts">{ui.discuss[language]} <Arrow /></Link><Link className="text-link" to="/?section=works">{ui.explore[language]} <Arrow diagonal={false} /></Link></div>
    <div className="hero-footer"><span>{l(content.hero.location, language)}</span><span>{ui.collection[language]}</span></div>
  </div></section>;
}

function responsiveCover(path: string, full = false) {
  if (!path.endsWith('.webp')) return {};
  const root = asset(path.replace('/img/', '/img/previews/').replace(/\.webp$/, ''));
  const sources = [640, 1200].map(width => `${root}-${width}.webp ${width}w`);
  if (full) sources.push(`${asset(path)} 2304w`);
  return {
    srcSet: sources.join(', '),
    sizes: full ? '(max-width: 1280px) 94vw, 1168px' : '(max-width: 700px) 94vw, (max-width: 1280px) 47vw, 572px',
  };
}

function ProjectCard({ project, language }: { project: Project; language: Language }) {
  const card = useRef<HTMLElement>(null);
  const [loadCover, setLoadCover] = useState(() => !window.IntersectionObserver);

  useEffect(() => {
    if (loadCover || !card.current) return;
    const load = () => setLoadCover(true);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) load();
    }, { rootMargin: '420px 0px' });
    observer.observe(card.current);
    window.addEventListener('beforeprint', load);
    return () => {
      observer.disconnect();
      window.removeEventListener('beforeprint', load);
    };
  }, [loadCover]);

  const casePath = `/case/${project.slug}`;
  const label = `${ui.viewCase[language]} ${project.title}`;
  const coverProps = {
    className: `project-cover project-cover--${project.slug}`,
    style: { backgroundColor: project.accent },
    children: loadCover && (
      <img {...responsiveCover(project.cover)} src={asset(project.cover)} loading="lazy" decoding="async"
        alt={`${project.title} — ${l(project.summary, language)}`} />
    ),
  };

  return <article className="project-card" ref={card} onFocus={() => setLoadCover(true)}>
    <Link {...coverProps} to={casePath} aria-label={label} />
    <Link className="project-title" to={casePath} aria-label={label}><h3>{project.title}</h3><Arrow /></Link>
    <p>{l(project.summary, language)}</p>
    <small>{l(project.description, language)}</small>
  </article>;
}

function Works({ language }: { language: Language }) {
  const featured = projects[0];
  return <section className="works light-section" id="works" aria-labelledby="works-title"><div className="container"><div className="section-heading"><LineHeading as="h2" id="works-title">{ui.selected[language]}</LineHeading><span>05</span></div>
    <article className="featured-project"><Link className="featured-image" style={{ backgroundColor: featured.accent }} to={`/case/${featured.slug}`} aria-label={`${ui.viewCase[language]} ${featured.title}`}><img {...responsiveCover(featured.cover, true)} sizes="(max-width: 1100px) 94vw, 620px" src={asset(featured.cover)} alt={`${featured.title} — ${l(featured.summary, language)}`} loading="lazy" decoding="async" /></Link><div className="featured-info"><p className="eyebrow">{l(featured.category, language)}</p><h3>{featured.title}</h3><p>{l(featured.description, language)}</p><Link className="button button-white" to={`/case/${featured.slug}`}>{ui.viewCase[language]} <Arrow /></Link></div></article>
    <div className="project-grid">
      {projects.slice(1).map(project => (
        <ProjectCard key={project.slug} project={project} language={language} />
      ))}
    </div>
  </div></section>;
}

function About({ language }: { language: Language }) {
  return <section className="about light-section" id="about" aria-labelledby="about-title"><div className="container about-layout"><picture className="portrait"><source media="(max-width: 700px)" srcSet={asset('/design/02-07.jpeg')} /><img src={asset('/design/01-07.jpeg')} alt={ui.portrait[language]} loading="lazy" decoding="async" /></picture><div className="about-heading"><p className="eyebrow">{l(content.about.eyebrow, language)}</p><LineHeading as="h2" id="about-title">{l(content.name, language)}</LineHeading></div><div className="about-copy"><p className="about-lead">{l(content.about.first, language)}</p><p>{l(content.about.second, language)}</p></div></div></section>;
}

function Experience({ language }: { language: Language }) {
  return <section className="experience light-section" id="experience" aria-labelledby="experience-title"><div className="container"><LineHeading as="h2" id="experience-title">{ui.experience[language]}</LineHeading><div className="experience-list">{content.experience.map((item) => <article className="experience-row" key={item.company.ru}><p className="experience-date">{l(item.date, language)}</p><div><h3>{l(item.company, language)}</h3><p>{l(item.text, language)}</p></div><strong>{l(item.role, language)}</strong></article>)}</div><Link className="button button-dark" to="/resume">{ui.viewCv[language]} <Arrow /></Link></div></section>;
}

function Stack({ language }: { language: Language }) {
  return <section className="stack" id="stack" aria-labelledby="stack-title"><div className="container"><LineHeading as="h2" id="stack-title">{ui.stack[language]}</LineHeading><div>{content.stack.map((item) => <div className="stack-row" key={item.label.ru}><strong>{l(item.label, language)}</strong><span>{typeof item.value === 'string' ? item.value : l(item.value, language)}</span></div>)}</div></div></section>;
}

const limits = { from_name: 120, email: 254, message: 5000 };
const emailPattern = /^[^\s@,;<>]+@[^\s@.,;<>]+(?:\.[^\s@.,;<>]+)+$/;
type Status = 'idle' | 'sending' | 'success' | 'error';
function ContactForm({ language }: { language: Language }) {
  const [values, setValues] = useState({ from_name: '', email: '', message: '' });
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const trap = useRef<HTMLInputElement>(null);
  const subject = ui.subject[language];
  const name = values.from_name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const nameError = !name || values.from_name.length > limits.from_name;
  const emailError = values.email.length > limits.email || !emailPattern.test(email);
  const messageError = !message || values.message.length > limits.message;
  const change = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name: field, value } = event.currentTarget;
    setValues(previous => ({ ...previous, [field]: value }));
  };

  function openEmailDraft() {
    // Keep the draft out of the DOM until the visitor chooses their mail app.
    const params = new URLSearchParams({ subject, body: `${message}\n\n${name}\n${email}` });
    const draft = document.createElement('a');
    draft.href = `mailto:${contacts.email}?${params.toString().replace(/\+/g, '%20')}`;
    draft.click();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    if (trap.current?.value) {
      // Offer the mail app if an autofill tool populated the anti-spam field.
      setStatus('error');
      return;
    }
    setTouched(true);
    const invalid = nameError ? 'contact-name' :
      emailError ? 'contact-email' : messageError ? 'contact-message' : null;
    if (invalid) {
      document.getElementById(invalid)?.focus();
      return;
    }
    const body = new FormData();
    body.set('_subject', subject);
    body.set('from_name', name);
    body.set('email', email);
    body.set('message', message);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    setStatus('sending');
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST', body, signal: controller.signal,
        credentials: 'omit', redirect: 'error', referrerPolicy: 'origin', cache: 'no-store',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Unconfirmed submission');
      if (response.status !== 204) {
        const result = await response.json();
        const accepted = result?.ok === true ||
          (result?.ok === undefined && typeof result?.next === 'string' && result.next.trim());
        if (!accepted || result.error || result.errors?.length) throw new Error('Unconfirmed submission');
      }
      setStatus('success');
      setValues({ from_name: '', email: '', message: '' });
      setTouched(false);
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
    }
  }
  return <div className="contact-card" aria-live="polite"><h3>{ui.write[language]}</h3>{status === 'success' ? <div className="form-success"><span className="check-icon" aria-hidden="true">✓</span><h4>{ui.sent[language]}</h4><p>{ui.thanks[language]}</p><button className="button button-dark" type="button" onClick={() => {
      setStatus('idle');
      requestAnimationFrame(() => document.getElementById('contact-name')?.focus());
    }}>{ui.again[language]} <Arrow /></button></div> : <form action={formEndpoint} method="POST" onSubmit={submit} noValidate>
    <input ref={trap} type="text" name="_gotcha" autoComplete="off" tabIndex={-1} hidden />
    <label htmlFor="contact-name">{ui.name[language]}</label><input id="contact-name" required maxLength={limits.from_name} name="from_name" type="text" autoComplete="name" value={values.from_name} onChange={change} aria-invalid={touched && nameError} aria-describedby={touched && nameError ? 'name-error' : undefined} placeholder={ui.namePlaceholder[language]} disabled={status === 'sending'} />{touched && nameError && <span className="field-error" id="name-error">{ui.nameError[language]}</span>}
    <label htmlFor="contact-email">{ui.email[language]}</label><input id="contact-email" required maxLength={limits.email} name="email" type="email" autoComplete="email" value={values.email} onChange={change} aria-invalid={touched && emailError} aria-describedby={touched && emailError ? 'email-error' : undefined} placeholder="name@example.com" disabled={status === 'sending'} />{touched && emailError && <span className="field-error" id="email-error">{ui.emailError[language]}</span>}
    <label htmlFor="contact-message">{ui.need[language]}</label><textarea id="contact-message" required maxLength={limits.message} name="message" value={values.message} onChange={change} aria-invalid={touched && messageError} aria-describedby={touched && messageError ? 'message-error' : undefined} placeholder={ui.details[language]} disabled={status === 'sending'} />{touched && messageError && <span className="field-error" id="message-error">{ui.detailsError[language]}</span>}
    {status === 'error' && <div className="form-error" role="alert"><p>{ui.deliveryError[language]}</p><button type="button" onClick={openEmailDraft}>{ui.mailLink[language]} <Arrow /></button></div>}
    <p className="contact-notice">{ui.privacy[language]}</p>
    <button className="button button-dark submit-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? ui.sending[language] : ui.send[language]}{status !== 'sending' && <Arrow />}</button>
  </form>}</div>;
}

function Contacts({ language }: { language: Language }) {
  return <section className="contacts" id="contacts" aria-labelledby="contacts-title"><div className="container contacts-layout"><div className="contacts-copy"><p className="eyebrow">{ui.contact[language]}</p><LineHeading as="h2" id="contacts-title">{ui.tell[language]}</LineHeading><p>{ui.idea[language]}</p><div className="contact-links"><a href={contacts.telegramUrl} target="_blank" rel="noopener noreferrer">Telegram&nbsp; / &nbsp;{contacts.telegram} <Arrow /></a><a href={`mailto:${contacts.email}`}>{ui.mail[language]}&nbsp; / &nbsp;{contacts.email} <Arrow /></a><a href={contacts.githubUrl} target="_blank" rel="noopener noreferrer">GitHub&nbsp; / &nbsp;{contacts.github.split('/').pop()} <Arrow /></a></div></div><ContactForm language={language} /></div><footer className="container footer"><span>{l(content.name, language)}</span><Link to="/">{ui.top[language]} ↑</Link></footer></section>;
}

function Home({ language }: { language: Language }) { return <main><Hero language={language} /><Works language={language} /><About language={language} /><Experience language={language} /><Stack language={language} /><Contacts language={language} /></main>; }

function Case({ language }: { language: Language }) {
  const { slug } = useParams(); const project: Project | undefined = projects.find((item) => item.slug === slug);
  if (!project) return <main className="light-section missing"><div className="container"><LineHeading as="h1">{ui.missing[language]}</LineHeading><Link to="/?section=works">{ui.all[language]}</Link></div></main>;
  return <main className="case-page light-section"><div className="container"><Link className="back-link" to="/?section=works">{ui.all[language]}</Link><p className="eyebrow case-eyebrow">{l(project.category, language)}</p><LineHeading as="h1">{project.title}</LineHeading>{project.subtitle && <p className="case-project-subtitle">{l(project.subtitle, language)}</p>}{project.status && <p className="case-project-status">{ui.status[language]}{l(project.status, language)}</p>}
    {['bm-pravo', 'ink-wok', 'peakman'].includes(project.slug) && (
      <p className={project.slug === 'bm-pravo' ? 'case-live-note' : 'case-live-note case-live-note--responsive'}>
        {ui.commercial[language]}
        <span aria-hidden="true">·</span>
        <a href={project.url} target="_blank" rel="noopener noreferrer">
          {ui.published[language]}{project.url.startsWith('http:') && ' (HTTP)'} <Arrow />
        </a>
      </p>
    )}
    {project.slug === 'primal' && (
      <p className="case-live-note case-live-note--primal">
        <span>{ui.parallax[language]}</span>
        <a href={project.url} target="_blank" rel="noopener noreferrer">
          {ui.begin[language]} <Arrow />
        </a>
      </p>
    )}
    <div className={`case-image case-image--${project.slug}`}>
      <picture>
        {project.slug === 'advolatum' && <source media="(max-width: 700px)" srcSet={asset('/design/05-01.jpeg')} />}
        <img {...responsiveCover(project.image, true)} src={asset(project.image)} alt={`${project.title} — ${l(project.summary, language)}`} />
      </picture>
    </div>
    <div className="case-details">{project.overview && <div><h2>{ui.overview[language]}</h2><div>{project.overview.map((paragraph) => <p key={paragraph.en}>{l(paragraph, language)}</p>)}</div></div>}{project.technologies && <div><h2>{ui.tech[language]}</h2><p>{project.technologies.join(' · ')}</p></div>}{project.features && <div><h2>{ui.features[language]}</h2><ul className="case-project-features">{project.features.map((feature) => <li key={feature.en}>{l(feature, language)}</li>)}</ul></div>}<div><h2>{ui.task[language]}</h2><p>{l(project.task, language)}</p></div><div><h2>{ui.work[language]}</h2><p>{l(project.work, language)}</p></div><div><h2>{ui.result[language]}</h2><p>{l(project.result, language)}</p></div></div><a className="button button-dark" href={project.url} target="_blank" rel="noopener noreferrer">{ui.visit[language]}{project.url.startsWith('http:') && ' (HTTP)'} <Arrow /></a></div></main>;
}

function isAppleMobile() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

async function loadResume(url: string, name: string, controller: AbortController) {
  const timeout = window.setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error('Resume unavailable');
    const blob = await response.blob();
    if (await blob.slice(0, 5).text() !== '%PDF-') throw new Error('Unexpected file type');
    return new File([blob], name, { type: 'application/pdf' });
  } finally {
    window.clearTimeout(timeout);
  }
}

function Resume({ language }: { language: Language }) {
  const pdfUrl = asset(`/resume/ivan-bondarenko-${language}.pdf`);
  const pdfName = `Ivan_Bondarenko_Resume_${language.toUpperCase()}.pdf`;
  const preload = useRef<File | Promise<File> | null>(null);
  const active = useRef<AbortController | null>(null);
  const [downloadError, setDownloadError] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    setDownloadError(false);
    setDownloading(false);
    const controller = new AbortController();
    if (isAppleMobile()) {
      // A prepared file lets Safari open the share sheet in the user's tap handler.
      const pending = loadResume(pdfUrl, pdfName, controller);
      preload.current = pending;
      pending.then(
        file => { if (preload.current === pending) preload.current = file; },
        () => { if (preload.current === pending) preload.current = null; },
      );
    }
    return () => {
      controller.abort();
      active.current?.abort();
      active.current = null;
      preload.current = null;
    };
  }, [pdfUrl, pdfName]);

  async function downloadResume(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setDownloadError(false);
    setDownloading(true);
    try {
      const prepared = preload.current;
      const file = prepared instanceof File ? prepared :
        await (prepared ?? loadResume(pdfUrl, pdfName, controller));
      if (active.current !== controller) return;
      if (isAppleMobile() && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: pdfName });
        } catch (error) {
          if (!(error instanceof DOMException && error.name === 'AbortError')) throw error;
        }
        return;
      }
      const url = URL.createObjectURL(new Blob([file], { type: 'application/octet-stream' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = pdfName;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      if (active.current === controller) setDownloadError(true);
    } finally {
      if (active.current === controller) {
        active.current = null;
        setDownloading(false);
      }
    }
  }
  return <main className="resume-page light-section"><div className="container">
    <Link className="back-link" to="/">{ui.home[language]}</Link>
    <div className="resume-head"><div><p className="eyebrow">{ui.cv[language]}</p><LineHeading as="h1">{l(resumeData.name, language)}</LineHeading><p>{l(resumeData.title, language)}</p><span>{l(resumeData.location, language)}</span></div><div><a className="button button-dark" href={pdfUrl} download={pdfName} aria-busy={downloading} onClick={(event) => void downloadResume(event)}>{downloading ? ui.loading[language] : ui.download[language]} <Arrow diagonal={false} /></a>{downloadError && <p className="download-error" role="alert">{ui.pdfError[language]} <a href={pdfUrl} target="_blank" rel="noopener noreferrer">PDF <Arrow /></a></p>}</div></div>
    <div className="cv-contact-grid" aria-label={ui.contacts[language]}><a href={`mailto:${contacts.email}`}>{contacts.email}</a><a href={contacts.telegramUrl} target="_blank" rel="noopener noreferrer">Telegram&nbsp; {contacts.telegram}</a><a href={contacts.githubUrl} target="_blank" rel="noopener noreferrer">GitHub&nbsp; <Arrow /></a><a href={contacts.portfolioUrl} target="_blank" rel="noopener noreferrer">{ui.portfolio[language]}&nbsp; <Arrow /></a></div>
    <section className="cv-summary" aria-labelledby="cv-summary-title"><div className="cv-summary-copy"><p className="eyebrow">{ui.profile[language]}</p><h2 id="cv-summary-title">{ui.about[language]}</h2><p>{l(resumeData.summary, language)}</p></div><picture className="cv-portrait"><source media="(max-width: 700px)" srcSet={asset('/design/02-07.jpeg')} /><img src={asset('/design/01-07.jpeg')} alt={ui.portrait[language]} loading="lazy" decoding="async" /></picture></section>
    <section className="cv-section" aria-labelledby="cv-experience-title"><div className="cv-section-heading"><p className="eyebrow">01 / {ui.career[language]}</p><h2 id="cv-experience-title">{ui.jobs[language]}</h2></div><div className="cv-experience-list">{resumeData.experience.map((job) => <article className="cv-job" key={job.company.ru}><div className="cv-job-aside"><span>{l(job.period, language)}</span></div><div className="cv-job-main"><h3>{l(job.company, language)}</h3><p className="cv-job-role">{l(job.role, language)}</p><p>{l(job.intro, language)}</p><ul>{job.bullets.map((point) => <li key={point.ru}>{l(point, language)}</li>)}</ul><p className="cv-job-stack"><strong>{ui.toolsLabel[language]}</strong> {job.stack}</p></div></article>)}</div></section>
    <div className="cv-bottom-grid"><section className="cv-section" aria-labelledby="cv-skills-title"><div className="cv-section-heading"><p className="eyebrow">02 / {ui.tools[language]}</p><h2 id="cv-skills-title">{ui.skills[language]}</h2></div>{resumeData.skills.map((group) => <div className="cv-detail" key={group.label.ru}><h3>{l(group.label, language)}</h3><p>{l(group.items, language)}</p></div>)}</section><div><section className="cv-section" aria-labelledby="cv-education-title"><div className="cv-section-heading"><p className="eyebrow">03 / {ui.educationLabel[language]}</p><h2 id="cv-education-title">{ui.education[language]}</h2></div>{resumeData.education.map((item) => <div className="cv-detail" key={item.year}><span className="cv-year">{item.year}</span><h3>{l(item.institution, language)}</h3><p>{l(item.detail, language)}</p></div>)}</section><section className="cv-section cv-extra" aria-labelledby="cv-extra-title"><div className="cv-section-heading"><p className="eyebrow">04 / {ui.additional[language]}</p><h2 id="cv-extra-title">{ui.availability[language]}</h2></div><p>{resumeData.languages.map((item) => l(item, language)).join(' · ')}</p><p>{l(resumeData.additional, language)}</p></section></div></div>
  </div></main>;
}

function AnimatedRoutes({ language }: { language: Language }) {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [phase, setPhase] = useState<'idle' | 'leaving' | 'entering'>('idle');
  const previousPath = useRef<string | null>(null);
  const stage = useScrollReveal(shown.pathname);

  useEffect(() => {
    window.addEventListener('pagehide', rememberScrollPosition);
    return () => window.removeEventListener('pagehide', rememberScrollPosition);
  }, []);

  useEffect(() => {
    if (location.pathname === shown.pathname) {
      setPhase((current) => current === 'leaving' ? 'idle' : current);
      if (location.key !== shown.key || location.search !== shown.search) setShown(location);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('idle');
      setShown(location);
      return;
    }
    setPhase('leaving');
    const timer = window.setTimeout(() => {
      setShown(location);
      setPhase('entering');
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('idle')));
    }, 240);
    return () => window.clearTimeout(timer);
  }, [location, shown.pathname, shown.search, shown.key]);

  useLayoutEffect(() => {
    const scrollY = previousPath.current === null ? getReloadPosition(shown.key) : null;
    if (scrollY !== null) {
      let cancelRestore: (() => void) | undefined;
      const frame = requestAnimationFrame(() => {
        previousPath.current = shown.pathname;
        cancelRestore = restoreAfterLayout(scrollY);
      });
      return () => {
        cancelAnimationFrame(frame);
        cancelRestore?.();
      };
    }
    const section = new URLSearchParams(shown.search).get('section');
    const onHome = shown.pathname === '/';
    const target = onHome && section && content.nav.some(item => item.id === section)
      ? document.getElementById(section) : null;
    const smooth = previousPath.current === shown.pathname &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldFocus = previousPath.current !== null || target;
    previousPath.current = shown.pathname;
    const frame = requestAnimationFrame(() => {
      const behavior = smooth ? 'smooth' : 'instant';
      if (target) target.scrollIntoView({ behavior });
      else window.scrollTo({ top: 0, behavior });
      if (shouldFocus) {
        const heading = (target ?? document).querySelector<HTMLElement>(target ? 'h2' : 'main h1');
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [shown.pathname, shown.search, shown.key]);

  useEffect(() => {
    const project = projects.find(item => shown.pathname === '/case/' + item.slug);
    const title = project?.title ?? (shown.pathname === '/resume' ? ui.resume[language] : '');
    document.title = title ? title + ' — ' + l(content.name, language)
      : ui.pageTitle[language];
  }, [language, shown.pathname]);

  return <div ref={stage} className={`route-stage route-stage--${phase}`}><Routes location={shown}>
    <Route path="/" element={<Home language={language} />} />
    <Route path="/case/:slug" element={<Case language={language} />} />
    <Route path="/resume" element={<Resume language={language} />} />
    <Route path="*" element={<Home language={language} />} />
  </Routes></div>;
}

function App() {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('portfolio-language');
      if (isLanguage(saved)) return saved;
    } catch { /* Browser preferences still work without storage. */ }
    const locale = navigator.language.toLowerCase().split('-')[0];
    return isLanguage(locale) ? locale : 'en';
  });
  const setLanguage = (value: Language) => { setLanguageState(value);
    try { localStorage.setItem('portfolio-language', value); } catch { /* Session only */ } };
  useEffect(() => { document.documentElement.lang = language === 'zh' ? 'zh-Hans' : language;
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.pageDescription[language]); }, [language]);
  return <HashRouter><Header language={language} setLanguage={setLanguage} /><AnimatedRoutes language={language} /></HashRouter>;
}
export default App;
