import { FormEvent, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'

const phone = '040 542 4915'
const email = 'toimisto@tilitoimistonissinen.com'

type ModalProps = { open: boolean; onClose: () => void }

function Arrow() { return <span aria-hidden="true">→</span> }

function ContactModal({ open, onClose }: ModalProps) {
  const dialog = useRef<HTMLDivElement>(null)
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', closeOnEscape)
    const timer = window.setTimeout(() => dialog.current?.querySelector<HTMLElement>('input')?.focus(), 120)
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', closeOnEscape); window.clearTimeout(timer) }
  }, [open, onClose])

  if (!open) return null

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    window.setTimeout(() => { setSubmitting(false); setSent(true) }, 650)
  }

  return <div className="modal-layer" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="contact-modal" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
      <button className="close-button" onClick={onClose} aria-label="Sulje yhteydenottolomake">×</button>
      {sent ? <div className="success-state" aria-live="polite"><div className="check">✓</div><p className="eyebrow">Kiitos</p><h2 id="contact-modal-title">Yhteydenotto lähetetty</h2><p>Tämä on verkkosivuluonnoksen demotoiminto. Viestiä ei toimitettu tai tallennettu.</p><button className="button button-dark" onClick={onClose}>Sulje</button></div> : <>
        <p className="eyebrow">Ota yhteyttä</p><h2 id="contact-modal-title">Jätä yhteydenottopyyntö</h2><p className="form-intro">Lomake on tämän verkkosivuluonnoksen demo eikä lähetä tietoja eteenpäin.</p>
        <form onSubmit={submit}>
          <div className="form-grid"><label>Nimi <span aria-hidden="true">*</span><input required name="name" autoComplete="name" /></label><label>Sähköposti <span aria-hidden="true">*</span><input required name="email" type="email" autoComplete="email" /></label><label>Puhelinnumero<input name="phone" type="tel" autoComplete="tel" /></label><label>Yritys<input name="company" autoComplete="organization" /></label></div>
          <label>Viesti <span aria-hidden="true">*</span><textarea required name="message" rows={4} /></label>
          <button className="button button-dark submit" disabled={submitting}>{submitting ? 'Lähetetään…' : 'Lähetä yhteydenotto'} <Arrow /></button>
        </form>
      </>}
    </div>
  </div>
}

function Header({ onContact }: { onContact: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const [onHero, setOnHero] = useState(location.pathname === '/')

  useEffect(() => {
    const updateHeaderTone = () => {
      const hero = document.querySelector('.hero')
      setOnHero(location.pathname === '/' && window.scrollY < (hero?.clientHeight ?? 0) - 100)
    }
    updateHeaderTone()
    window.addEventListener('scroll', updateHeaderTone, { passive: true })
    return () => window.removeEventListener('scroll', updateHeaderTone)
  }, [location.pathname])

  return <header className={`site-header ${onHero ? 'header-on-hero' : 'header-solid'}`}><div className="header-inner">
    <Link className="brand" to="/" aria-label="Tilitoimisto Nissinen, etusivu"><span className="brand-mark">N</span><span>Tilitoimisto<br />Nissinen</span></Link>
    <button className="menu-button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}><span></span><span></span><span></span><span className="sr-only">Valikko</span></button>
    <nav id="main-navigation" className={menuOpen ? 'nav-open' : ''} aria-label="Päänavigaatio">
      <NavLink to="/" onClick={() => setMenuOpen(false)}>Etusivu</NavLink><NavLink to="/palvelut" onClick={() => setMenuOpen(false)}>Palvelut</NavLink><NavLink to="/yhteystiedot" onClick={() => setMenuOpen(false)}>Yhteystiedot</NavLink>
      <button className="button button-nav" onClick={onContact}>Ota yhteyttä <Arrow /></button>
    </nav>
  </div></header>
}

function Footer({ onContact }: { onContact: () => void }) {
  return <footer><div className="footer-main container"><div><Link className="brand footer-brand" to="/"><span className="brand-mark">N</span><span>Tilitoimisto<br />Nissinen</span></Link><p className="footer-note">Tilitoimistopalvelut Kuopiossa</p></div><div className="footer-links"><div><p className="footer-label">Yhteystiedot</p><a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a><a href={`mailto:${email}`}>{email}</a></div><div><p className="footer-label">Sivut</p><Link to="/palvelut">Palvelut</Link><Link to="/yhteystiedot">Yhteystiedot</Link><button onClick={onContact}>Ota yhteyttä</button></div></div></div><div className="footer-bottom container"><span>Y-tunnus 1046706-9</span><span>Tämä on itsenäisesti laadittu verkkosivuluonnos, eikä se ole yrityksen virallinen verkkosivusto.</span></div></footer>
}

function PageIntro({ label, title, action, children }: { label: string; title: string; action?: React.ReactNode; children: React.ReactNode }) { return <section className="page-intro"><div className="container"><p className="eyebrow">{label}</p><h1>{title}</h1>{action}<div className="intro-copy">{children}</div></div></section> }

const serviceCards = [
  { title: 'Kirjanpito', copy: '[Kirjanpitopalvelun tarkempi sisältö tulee tähän]', image: '/images/bookkeeping-documents.png', anchor: 'kirjanpito', alt: 'Järjesteltyjä tositteita, laskuja ja laskin työpöydällä' },
  { title: 'Taloushallinto', copy: '[Yrityksen tarjoamien taloushallinnon palveluiden tarkempi kuvaus tulee tähän]', image: '/images/financial-admin.png', anchor: 'taloushallinto', alt: 'Taloushallinnon asiakirjoja ja kannettava tietokone toimistossa' },
  { title: 'Muut palvelut', copy: '[Mahdolliset palkanlaskenta-, vero- tai neuvontapalvelut tulevat tähän]', image: '/images/admin-paperwork.png', anchor: 'muut-palvelut', alt: 'Hallinnollisia asiakirjoja tarkastellaan toimistopöydän ääressä' },
]

function Home({ onContact }: { onContact: () => void }) {
  return <><main><section className="hero"><img src="/images/kuopio-lake-hero.png" alt="Rauhallinen suomalainen järvimaisema" /><div className="hero-shade"></div><div className="hero-content container"><p className="eyebrow hero-eyebrow">Tilitoimisto Kuopiossa</p><h1>Tilitoimisto<br />Nissinen</h1><p className="hero-lead">Tilitoimistopalvelut Kuopiossa</p><p className="hero-copy">[Lyhyt kuvaus yrityksestä ja palveluista tulee tähän]</p><div className="hero-actions"><button className="button button-light" onClick={onContact}>Ota yhteyttä <Arrow /></button><Link className="text-link light-link" to="/palvelut">Tutustu palveluihin <Arrow /></Link></div></div><div className="hero-bottom container"><span>Kuopio</span><span aria-hidden="true">↓</span></div></section>
  <section className="intro-section container section-grid"><div className="image-frame intro-image"><div className="content-image-placeholder" role="img" aria-label="Yrityksesi kuva">Yrityksesi kuva</div></div><div className="intro-text"><p className="eyebrow">Tilitoimisto Nissinen</p><h2>Selkeä paikka yrityksesi taloushallinnon tiedoille.</h2><p>[Yrityksen lyhyt esittely tulee tähän]</p><p>[Yrityksen toimintatapa, vahvuudet tai historia tulee tähän]</p><Link className="text-link" to="/yhteystiedot">Yhteystiedot <Arrow /></Link></div></section>
  <section className="services-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">Palvelut</p><h2>Palvelukokonaisuudet<br />selkeästi esillä.</h2></div><Link className="text-link" to="/palvelut">Kaikki palvelut <Arrow /></Link></div><div className="service-grid">{serviceCards.map((card) => <Link to={`/palvelut#${card.anchor}`} className="service-card" key={card.title}><div className="card-image"><img src={card.image} alt={card.alt} loading="lazy" /></div><div className="card-content"><h3>{card.title}</h3><span className="card-arrow" aria-hidden="true">↗</span></div></Link>)}</div></div></section>
  <section className="approach-section container"><div><p className="eyebrow">Toimintatapa</p><h2>[Yrityksen toimintatapa ja se, mikä erottaa Tilitoimisto Nissisen muista vaihtoehdoista, tulee tähän]</h2></div><div className="approach-aside"><div className="software-image-placeholder" role="img" aria-label="tähän, mitä ohjelmistoja käytätte">tähän, mitä ohjelmistoja käytätte</div></div></section>
  <section className="final-cta container"><div><p className="eyebrow">Ota yhteyttä</p><h2>Voimmeko olla avuksi?</h2><p>[Lyhyt yhteydenottoon kannustava teksti tulee tähän]</p></div><button className="button button-dark" onClick={onContact}>Ota yhteyttä <Arrow /></button></section></main></>
}

function Services() { return <main><PageIntro label="Palvelut" title="Tilitoimistopalvelut"><p>[Tähän tulee lyhyt johdanto Tilitoimisto Nissisen palveluista, kun tarkempi palveluvalikoima on vahvistettu.]</p></PageIntro><section className="service-details container">{serviceCards.map((service, index) => <article className={`detail-row ${index % 2 ? 'detail-reverse' : ''}`} id={service.anchor} key={service.title}><div className="detail-image image-frame"><img src={service.image} alt={service.alt} loading="lazy" /></div><div className="detail-copy"><p className="eyebrow">0{index + 1} / Palvelu</p><h2>{service.title}</h2><p>{index === 0 ? '[Kirjanpitopalvelun sisältö, käytännön toteutus ja kenelle palvelu sopii tulee tähän]' : index === 1 ? '[Yrityksen tarjoamien taloushallinnon palveluiden tarkempi sisältö tulee tähän]' : '[Mahdolliset palkanlaskenta-, vero-, raportointi- tai neuvontapalvelut tulevat tähän, mikäli yritys tarjoaa niitä]'}</p></div></article>)}</section><section className="client-journey"><div className="container"><p className="eyebrow">Näin asiakkuus etenee</p><h2>Asiakkuuden vaiheet<br />selkeästi esillä.</h2><div className="journey-grid"><article><span>01</span><h3>Yhteydenotto</h3><p>[Kuvaus ensimmäisestä yhteydenotosta ja tarvittavista tiedoista tulee tähän]</p></article><article><span>02</span><h3>Yhteinen aloitus</h3><p>[Kuvaus palvelun käynnistämisestä ja sovittavista asioista tulee tähän]</p></article><article><span>03</span><h3>Jatkuva yhteistyö</h3><p>[Kuvaus asiakkuuden käytännöistä ja yhteydenpidosta tulee tähän]</p></article></div></div></section></main> }

function Contact({ onContact }: { onContact: () => void }) { return <main><PageIntro label="Yhteystiedot" title="Yhteystiedot" action={<button className="button button-dark page-intro-cta" onClick={onContact}>Ota yhteyttä <Arrow /></button>}><p>[Yhteydenottoon liittyvä lisätieto tai yrityksen toivoma ohjeistus tulee tähän.]</p></PageIntro><section className="contact-page container"><div className="contact-panel"><p className="eyebrow">Tilitoimisto Nissinen</p><h2>Yhteystiedot</h2><dl><div><dt>Osoite</dt><dd>Luokkimäki 84<br />70800 Kuopio</dd></div><div><dt>Puhelin</dt><dd><a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a></dd></div><div><dt>Sähköposti</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div><div><dt>Y-tunnus</dt><dd>1046706-9</dd></div><div><dt>Aukioloajat</dt><dd>[Aukioloajat tulevat tähän]</dd></div></dl><button className="button button-dark" onClick={onContact}>Ota yhteyttä <Arrow /></button></div><section className="contact-details-extra"><div className="person-image-placeholder" role="img" aria-label="Mahdollinen kuva">Mahdollinen kuva</div><div><p className="eyebrow">Lisätiedot</p><h2>[Yrittäjän / yhteyshenkilön tiedot tulevat tähän]</h2><p>[Tehtävänimike tulee tähän]</p></div></section></section></main> }

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalInstance, setModalInstance] = useState(0)
  const openContact = () => setModalOpen(true)
  const closeContact = () => { setModalOpen(false); setModalInstance((value) => value + 1) }
  return <><Header onContact={openContact} /><Routes><Route path="/" element={<Home onContact={openContact} />} /><Route path="/palvelut" element={<Services />} /><Route path="/yhteystiedot" element={<Contact onContact={openContact} />} /></Routes><Footer onContact={openContact} /><ContactModal key={modalInstance} open={modalOpen} onClose={closeContact} /></>
}

export default App
