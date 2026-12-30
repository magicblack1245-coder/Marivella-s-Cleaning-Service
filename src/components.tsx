import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, ChevronDown, ChevronRight, Facebook, Menu, Phone, X } from 'lucide-react';
import { faqs, services } from '@/data';

type HeaderProps = { path: string; navigate: (path: string) => void };

const logoImage = 'https://cdn.builder.io/api/v1/image/assets%2F6d4f28ebde214f6f818467de9af4c5a5%2F0ffb5083fe8b4f90a8d83509343ed321?format=webp&width=800&height=1200';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand-lockup ${compact ? 'brand-lockup--compact' : ''}`}>
      <img className="brand-logo" src={logoImage} alt="Maribella’s Cleaning Service logo" />
      <div>
        <span className="brand-name">Marivella's</span>
        {!compact && <span className="brand-subtitle">Cleaning Service</span>}
      </div>
    </div>
  );
}

export function Header({ path, navigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const links = [
    { label: 'Home', path: '/' }, { label: 'About', path: '/about' }, { label: 'Services', path: '/services' },
    { label: 'Our Work', path: '/gallery' }, { label: 'How It Works', path: '/how-it-works' }, { label: 'Contact', path: '/contact' },
  ];
  const go = (nextPath: string) => { setOpen(false); navigate(nextPath); };
  return (
    <header className="site-header">
      <div className="header-inner container">
        <button className="logo-button" onClick={() => go('/')} aria-label="Marivella's Cleaning Service home"><Logo /></button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => <button key={link.path} className={path === link.path ? 'nav-link active' : 'nav-link'} onClick={() => go(link.path)}>{link.label}</button>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href="tel:+15125408908"><Phone size={15} /> <span>(512) 540-8908</span></a>
          <button className="button button--small button--gold" onClick={() => go('/contact')}>Get a quote <ArrowUpRight size={15} /></button>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="mobile-nav container" aria-label="Mobile navigation">{links.map((link) => <button key={link.path} className={path === link.path ? 'mobile-nav-link active' : 'mobile-nav-link'} onClick={() => go(link.path)}>{link.label}<ArrowUpRight size={15} /></button>)}<a className="mobile-call" href="tel:+15125408908"><Phone size={16} /> Call Marivella's</a></nav>}
    </header>
  );
}

export function Footer({ navigate }: { navigate: (path: string) => void }) {
  const serviceLinks = services.map((service) => service.title);
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div className="footer-intro"><Logo /><p>Professional residential and commercial cleaning for fresher, more welcoming spaces in Pflugerville, Texas.</p><a className="social-link" href="https://www.facebook.com/share/1FmdEevmMf/" target="_blank" rel="noopener noreferrer"><Facebook size={16} /> Facebook</a></div>
      <div><span className="footer-label">Explore</span><div className="footer-links">{['/', '/about', '/services', '/gallery', '/how-it-works', '/contact'].map((path, index) => <button key={path} onClick={() => navigate(path)}>{['Home', 'About Us', 'Services', 'Our Work', 'How It Works', 'Contact'][index]}</button>)}<button onClick={() => navigate('/privacy')}>Privacy Policy</button></div></div>
      <div><span className="footer-label">Services</span><div className="footer-links">{serviceLinks.map((service) => <button key={service} onClick={() => navigate('/services')}>{service}</button>)}</div></div>
      <div><span className="footer-label">Contact</span><div className="footer-contact"><a href="tel:+15125408908">+1 512-540-8908</a><span>Pflugerville, TX, USA</span><a href="https://www.facebook.com/share/1FmdEevmMf/" target="_blank" rel="noopener noreferrer">Follow on Facebook <ArrowUpRight size={13} /></a></div></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 Marivella's Cleaning Service. All Rights Reserved.</span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div>
  </footer>;
}

export function PageShell({ children, path, navigate }: { children: ReactNode; path: string; navigate: (path: string) => void }) {
  return <><Header path={path} navigate={navigate} /><main className="page-transition">{children}</main><Footer navigate={navigate} /><BackToTop /></>;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const onScroll = () => setVisible(window.scrollY > 520); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return visible ? <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ChevronUpIcon /></button> : null;
}

function ChevronUpIcon() { return <ChevronRight size={18} style={{ transform: 'rotate(-90deg)' }} />; }

export function SectionHeading({ eyebrow, title, description, align = 'left' }: { eyebrow: string; title: string; description?: string; align?: 'left' | 'center' }) {
  return <div className={`section-heading section-heading--${align}`}><span className="eyebrow"><span />{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function ServiceCard({ service, navigate, index }: { service: typeof services[number]; navigate: (path: string) => void; index: number }) {
  return <article className="service-card"><div className="service-image-wrap"><img src={service.image} alt={service.alt} loading={index > 2 ? 'lazy' : 'eager'} /><span className="service-number">0{index + 1}</span></div><div className="service-card-body"><div><span className="service-kicker">{service.shortTitle}</span><h3>{service.title}</h3></div><p>{service.description}</p><button className="text-button" onClick={() => navigate('/services')}>Explore service <ArrowUpRight size={15} /></button></div></article>;
}

export function FAQ({ items = faqs }: { items?: typeof faqs }) {
  const [open, setOpen] = useState<number | null>(null);
  return <div className="faq-list">{items.map((item, index) => <div className={open === index ? 'faq-item open' : 'faq-item'} key={item.question}><button className="faq-question" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}>{item.question}<span>{open === index ? <X size={17} /> : <ChevronDown size={18} />}</span></button>{open === index && <p className="faq-answer">{item.answer}</p>}</div>)}</div>;
}

export function PageIntro({ eyebrow, title, description, image, alt, children }: { eyebrow: string; title: string; description: string; image: string; alt: string; children?: ReactNode }) {
  return <section className="page-intro"><div className="container page-intro-grid"><div className="page-intro-copy"><span className="eyebrow"><span />{eyebrow}</span><h1>{title}</h1><p>{description}</p>{children}</div><div className="page-intro-image"><img src={image} alt={alt} /><div className="image-stamp">LOCAL<br /><strong>&amp;</strong><br />THOUGHTFUL</div></div></div></section>;
}

export function Comparison() {
  const [position, setPosition] = useState(54);
  return <div className="comparison"><img className="comparison-base" src="https://images.pexels.com/photos/8146213/pexels-photo-8146213.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Freshly cleaned living room" /><div className="comparison-before" style={{ width: `${position}%` }}><img src="https://images.pexels.com/photos/7061335/pexels-photo-7061335.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Interior awaiting a refresh" /></div><div className="comparison-line" style={{ left: `${position}%` }}><span>DRAG</span></div><input aria-label="Compare room images" type="range" min="8" max="92" value={position} onChange={(event) => setPosition(Number(event.target.value))} /><div className="comparison-label before">BEFORE</div><div className="comparison-label after">AFTER</div></div>;
}

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const timer = window.setTimeout(() => setVisible(false), 950); return () => window.clearTimeout(timer); }, []);
  return visible ? <div className="loader" role="status" aria-label="Loading Marivella's Cleaning Service"><div className="loader-logo-wrap"><img src={logoImage} alt="" /></div><div className="loader-wordmark">Marivella's <span>Cleaning Service</span></div><div className="loader-line"><i /></div></div> : null;
}

export function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return <div className="process-step"><span className="step-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>;
}

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => { event.preventDefault(); setError('Online form delivery is not connected yet. Please call (512) 540-8908 to request your quote.'); setSubmitted(false); };
  return <form className="quote-form" onSubmit={onSubmit} noValidate>
    <div className="form-heading"><span className="eyebrow"><span />Tell us about your space</span><h2>Request a free quote</h2><p>Share a few details and Marivella’s team can learn more about what you need.</p></div>
    <div className="form-grid"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Phone number<input name="phone" type="tel" required placeholder="(512) 000-0000" /></label><label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label><label>Property type<select name="property"><option>House</option><option>Apartment</option><option>Condo</option><option>Office</option><option>Commercial Property</option><option>Other</option></select></label><label>Cleaning service<select name="service"><option>Residential Cleaning</option><option>Move-In Cleaning</option><option>Move-Out Cleaning</option><option>Deep Cleaning</option><option>Standard Cleaning</option><option>Commercial Cleaning</option><option>Office Cleaning</option><option>Multiple Services</option><option>Not Sure</option></select></label><label>Preferred date<input name="date" type="date" /></label><label className="form-full">Specific areas needing attention<textarea name="details" rows={4} placeholder="Tell us about the rooms, size, or areas you’d like to prioritize" /></label></div>
    <div className="form-actions"><button className="button button--gold" type="submit">Request my free quote <ArrowUpRight size={16} /></button><span>Prefer to talk? <a href="tel:+15125408908">Call (512) 540-8908</a></span></div>{error && <p className="form-note form-note--error" role="alert">{error}</p>}{submitted && <p className="form-note">Thank you. We’ll be in touch shortly.</p>}
  </form>;
}
