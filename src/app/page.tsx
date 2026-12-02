"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const services = [
  ["01", "↗", "Financial & business consultancy", "Advisory support for funding, investment partnerships, business development and sustainable growth."],
  ["02", "⇄", "Import & export trading", "Product sourcing, supplier and buyer connections, trade partnerships and import/export opportunities."],
  ["03", "◇", "Solid mineral opportunities", "Connections between investors, licensed operators and international buyers in Nigeria's mineral sector."],
  ["04", "◎", "Export facilitation", "Helping Nigerian farmers, producers and exporters reach foreign buyers and distributors."],
  ["05", "✦", "International recruitment", "Connecting qualified Nigerian candidates with legitimate overseas employers and agencies."],
];

const values = ["Integrity", "Transparency", "Professionalism", "Reliability", "Partnership", "Excellence"];

function getEmailErrorMessage(error: unknown): string {
  const status =
    typeof error === "object" && error !== null && "status" in error && typeof error.status === "number"
      ? error.status
      : undefined;

  if (status === 0) {
    return "We couldn't connect to the email service. Check your internet connection and try again.";
  }
  if (status === 429) {
    return "The form has received too many requests. Please wait a moment before trying again.";
  }
  if (status === 400 || status === 401 || status === 403) {
    return "The enquiry service couldn't accept this submission. Please email contactuprightvision@gmail.com.";
  }

  return "We couldn't send your enquiry. Please try again or email contactuprightvision@gmail.com.";
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error" | "info"; message: string } | null>(null);
  const isSending = useRef(false);
  const formStatusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeMenu = () => setMenuOpen(false);

  function showFormStatus(status: { type: "success" | "error" | "info"; message: string } | null) {
    if (formStatusTimer.current) {
      clearTimeout(formStatusTimer.current);
      formStatusTimer.current = null;
    }

    setFormStatus(status);
    if (status) {
      formStatusTimer.current = setTimeout(() => {
        setFormStatus(null);
        formStatusTimer.current = null;
      }, 5_000);
    }
  }

  useEffect(() => {
    return () => {
      if (formStatusTimer.current) clearTimeout(formStatusTimer.current);
    };
  }, []);

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (isSending.current) return;

    showFormStatus(null);
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      showFormStatus({
        type: "info",
        message: "The online form is not configured yet. Please email contactuprightvision@gmail.com directly.",
      });
      return;
    }

    isSending.current = true;
    setIsSubmitting(true);

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      showFormStatus({ type: "success", message: "Thank you. Your enquiry has been sent successfully." });
    } catch (error) {
      console.error("EmailJS form submission failed:", error);
      showFormStatus({
        type: "error",
        message: getEmailErrorMessage(error),
      });
    } finally {
      isSending.current = false;
      setIsSubmitting(false);
    }
  }

  function showFormValidationMessage() {
    showFormStatus({
      type: "error",
      message: "Please complete all required fields and enter a valid email address before sending.",
    });
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" id="top"><div className="container nav-wrap">
        <a className="brand" href="#top"><Image className="brand-logo" src="/uvgrl-logo.png" alt="Upright Vision Global Resources Limited logo" width={856} height={768} priority /><span className="brand-text"><strong>UPRIGHT VISION</strong><small>GLOBAL RESOURCES LIMITED</small></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#values" onClick={closeMenu}>Our values</a><a href="#partnership" onClick={closeMenu}>Partnerships</a><a className="nav-cta" href="#contact" onClick={closeMenu}>Start a conversation <span>↗</span></a>
        </nav>
      </div></header>

      <main id="main-content">
        <section className="hero"><div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" /><div className="container hero-grid"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" /> Nigerian enterprise. Global reach.</p><h1>Building bridges to <em>better</em> opportunities.</h1><p className="hero-intro">We connect Nigerian businesses, products, people and possibilities with the right partners across the world.</p><div className="hero-actions"><a className="button button-primary" href="#contact">Work with us <span>↗</span></a><a className="text-link" href="#services">Explore our services <span>↓</span></a></div><div className="hero-note"><span className="note-dot" /> Integrity-led partnerships, built for long-term value.</div></div><div className="hero-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="world"><div className="world-grid" /><span className="world-pin pin-one" /><span className="world-pin pin-two" /><span className="world-pin pin-three" /></div><div className="art-label label-one"><strong>01</strong><span>Connect</span></div><div className="art-label label-two"><strong>02</strong><span>Grow</span></div><div className="art-label label-three"><strong>03</strong><span>Impact</span></div></div></div><div className="hero-bottom container"><span>Based in Ibadan, Nigeria</span><span className="scroll-cue">Scroll to discover <b>↓</b></span><span>Since 2023</span></div></section>
        <section className="trust-strip"><div className="container trust-inner"><span className="trust-label">Our work connects</span><span>Businesses</span><i /><span>Products</span><i /><span>Investment</span><i /><span>Talent</span><i /><span>Global markets</span></div></section>
        <section className="credentials-section" aria-labelledby="credentials-heading">
          <div className="container credentials-wrap">
            <div className="credentials-intro">
              <p className="eyebrow"><span className="eyebrow-line" /> A foundation of trust</p>
              <h2 id="credentials-heading">Registered to do business.<br /><em>Committed to compliance.</em></h2>
            </div>
            <div className="credential-cards">
              <article className="credential-card" tabIndex={0}>
                <span className="credential-index">01 / CORPORATE REGISTRATION</span>
                <h3>Certificate of Incorporation</h3>
                <p>Upright Vision Global Resources Limited was incorporated in Nigeria under the Companies and Allied Matters Act 2020.</p>
                <span className="credential-date">Incorporated 7 February 2023</span>
              </article>
              <article className="credential-card" tabIndex={0}>
                <span className="credential-index">02 / REGULATORY REGISTRATION</span>
                <h3>SCUML registration</h3>
                <p>The company holds a Certificate of Registration issued by the Special Control Unit Against Money Laundering.</p>
                <span className="credential-date">Certificate issued 16 November 2023</span>
              </article>
            </div>
          </div>
        </section>
        <section className="section" id="about"><div className="container about-grid"><div className="section-heading"><p className="eyebrow"><span className="eyebrow-line" /> Who we are</p><h2>A trusted link between local potential and the global business community.</h2></div><div className="about-copy"><p className="lead">Upright Vision Global Resources Limited is a Nigerian diversified business and international partnership company built to make meaningful connections happen.</p><p>From business consultancy and trade to export facilitation, solid-mineral opportunities and international recruitment, we bring the insight, relationships and professionalism needed to move opportunities forward.</p><a className="arrow-link" href="#contact">Learn more about UVGRL <span>↗</span></a></div></div><div className="container stats-grid"><div className="stat"><strong>01</strong><span>Partnership-first<br />approach</span></div><div className="stat"><strong>06</strong><span>Core business<br />values</span></div><div className="stat"><strong>∞</strong><span>Possibilities<br />connected</span></div><div className="stat stat-highlight"><strong>NG ↔ WORLD</strong><span>One purpose:<br />shared progress</span></div></div></section>
        <section className="purpose-section" aria-label="Our mission and vision">
          <div className="container purpose-grid">
            <article className="purpose-card">
              <p className="eyebrow"><span className="eyebrow-line" /> Our mission</p>
              <p>To connect businesses, products, investment opportunities and qualified human resources with local and international markets through ethical, professional and reliable services that promote economic growth and sustainable development.</p>
            </article>
            <article className="purpose-card purpose-card-dark">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Our vision</p>
              <p>To become a reputable Nigerian company with a strong international presence, recognized for excellence in business consultancy, global trade, export development, mineral-sector partnerships and workforce solutions.</p>
            </article>
          </div>
        </section>
        <section className="why-section" aria-labelledby="why-heading">
          <div className="container why-grid">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Why UVGRL</p>
              <h2 id="why-heading">Built around meaningful connections.</h2>
            </div>
            <ul className="why-list">
              <li>A diversified approach to business and international trade.</li>
              <li>A commitment to ethical and transparent business relationships.</li>
              <li>Connections between Nigerian suppliers and international markets.</li>
              <li>A partnership-oriented approach to business growth and recruitment.</li>
              <li>A focus on long-term value creation and sustainable opportunities.</li>
            </ul>
          </div>
        </section>
        <section className="section services-section" id="services"><div className="container"><div className="section-topline"><div><p className="eyebrow"><span className="eyebrow-line" /> What we do</p><h2>Practical expertise.<br /><em>Global perspective.</em></h2></div><p className="section-side-copy">We create the connections and provide the guidance that help businesses, products and people go further.</p></div><div className="services-grid">{services.map(([number, icon, title, description], index) => <article className={`service-card ${index === 0 ? "featured" : ""}`} key={title}><span className="service-number">{number}</span><div className="service-icon">{icon}</div><h3>{title}</h3><p>{description}</p><a href="#contact">Start a conversation <span>↗</span></a></article>)}</div></div></section>
        <section className="values-section" id="values"><div className="container values-grid"><div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> What guides us</p><h2>Good business<br /><em>starts with trust.</em></h2><p className="values-intro">Every relationship we build is grounded in the standards that make progress sustainable.</p></div><div className="values-list">{values.map((value, index) => <div className="value-item" key={value}><span>0{index + 1}</span><h3>{value}</h3><p>We pursue responsible, clear and lasting relationships.</p></div>)}</div></div></section>
        <section className="section" id="partnership"><div className="container partnership-card"><div className="partnership-orb" /><div className="partnership-copy"><p className="eyebrow"><span className="eyebrow-line" /> Let&apos;s build together</p><h2>Have an opportunity<br />worth <em>connecting?</em></h2><p>We welcome conversations with investors, buyers, exporters, employers, agencies and businesses ready to create something valuable.</p><a className="button button-dark" href="#contact">Partner with UVGRL <span>↗</span></a></div><div className="partnership-words"><span>INVESTORS</span><span>BUYERS</span><span>EXPORTERS</span><span>EMPLOYERS</span><span>PARTNERS</span></div></div></section>
        <section className="faq-section" aria-labelledby="faq-heading">
          <div className="container faq-grid">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Helpful information</p>
              <h2 id="faq-heading">Frequently asked<br /><em>questions.</em></h2>
            </div>
            <div className="faq-list">
              <details>
                <summary>What services does UVGRL provide?</summary>
                <p>We work across business consultancy, import and export trading, solid-mineral sector opportunities, export facilitation, and international recruitment.</p>
              </details>
              <details>
                <summary>Who can discuss a partnership with UVGRL?</summary>
                <p>We welcome enquiries from Nigerian producers and exporters, international buyers, investors, licensed mineral operators, businesses, overseas employers, and recruitment agencies.</p>
              </details>
              <details>
                <summary>Does UVGRL guarantee overseas employment?</summary>
                <p>No. Candidate referrals depend on legitimate opportunities shared by employers or recruitment partners. Selection, job placement, visas, and employment outcomes are determined by the relevant employers and authorities and are not guaranteed by UVGRL.</p>
              </details>
              <details>
                <summary>How can I send an enquiry right now?</summary>
                <p>Use the enquiry form below to send your details directly to our team. If the online form is unavailable, you can email us instead.</p>
              </details>
            </div>
          </div>
        </section>
        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Start a conversation</p>
              <h2>Let&apos;s build<br /><em>opportunities</em><br />together.</h2>
              <p className="contact-intro">Tell us what you are looking to achieve. We would be glad to explore how we can help.</p>
              <div className="contact-details">
                <a href="mailto:contactuprightvision@gmail.com"><span>Email us</span><strong>contactuprightvision@gmail.com</strong></a>
                <a href="https://wa.me/2348082018914" target="_blank" rel="noreferrer"><span>Call or WhatsApp</span><strong>+234 808 201 8914</strong></a>
                <div className="address"><span>Visit us</span><strong>Hope of Glory – Oyo SUBEB,<br />Agodi Gate, Ibadan, Oyo State, Nigeria.</strong></div>
              </div>
            </div>
            <div className="contact-form-wrap">
              <form className="contact-form" action="mailto:contactuprightvision@gmail.com" method="post" encType="text/plain" onSubmit={submitForm} onInvalidCapture={showFormValidationMessage} aria-busy={isSubmitting}>
                <div className="form-heading"><span>Send an enquiry</span></div>
                <label htmlFor="name">Your name <sup>*</sup></label>
                <input id="name" name="name" autoComplete="name" required placeholder="e.g. Ada Okafor" />
                <label htmlFor="email">Email address <sup>*</sup></label>
                <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
                <label htmlFor="interest">I am interested in <sup>*</sup></label>
                <select id="interest" name="service" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  <option>Business consultancy</option>
                  <option>Import &amp; export trading</option>
                  <option>Export facilitation</option>
                  <option>Solid mineral opportunities</option>
                  <option>International recruitment</option>
                  <option>Partnership opportunity</option>
                </select>
                <label htmlFor="message">How can we help? <sup>*</sup></label>
                <textarea id="message" name="message" rows={4} required placeholder="Tell us a little about your opportunity..." />
                <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send enquiry"} <span>↗</span>
                </button>
              </form>
              {formStatus && (
                <div className={`form-status ${formStatus.type}`} role={formStatus.type === "error" ? "alert" : "status"} aria-live={formStatus.type === "error" ? "assertive" : "polite"}>
                  <strong>{formStatus.type === "success" ? "Enquiry sent" : formStatus.type === "error" ? "Enquiry not sent" : "Form unavailable"}</strong>
                  <span>{formStatus.message}</span>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-about">
            <a className="brand" href="#top"><Image className="brand-logo" src="/uvgrl-logo.png" alt="" width={856} height={768} /><span className="brand-text"><strong>UPRIGHT VISION</strong><small>GLOBAL RESOURCES LIMITED</small></span></a>
            <p>Connecting Nigerian enterprise to global opportunities through trusted business partnerships.</p>
            <span className="footer-location">Ibadan, Oyo State, Nigeria</span>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <a href="#about">About us</a>
            <a href="#services">Our services</a>
            <a href="#values">Our values</a>
            <a href="#partnership">Partnerships</a>
            <a href="#faq-heading">FAQs</a>
          </div>
          <div className="footer-column footer-contact">
            <h2>Contact</h2>
            <a href="mailto:contactuprightvision@gmail.com">contactuprightvision@gmail.com</a>
            <a href="mailto:donshine2104@gmail.com">donshine2104@gmail.com</a>
            <a href="tel:+2348082018914">+234 808 201 8914</a>
            <a href="tel:+2348064689673">+234 806 468 9673</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Upright Vision Global Resources Limited. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
