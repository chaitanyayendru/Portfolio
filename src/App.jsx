import { useCallback, useState } from "react";
import Waves from "./Waves.jsx";
import Signature from "./Signature.jsx";
import { links, work, built, earlier, path, papers, writing, words } from "./data.js";

const Ext = ({ href, children, className }) => (
  <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
);

function Hero() {
  const [n, setN] = useState(2);
  const onSources = useCallback((k) => setN(k), []);
  return (
    <header className="hero">
      <Waves onSources={onSources} />
      <nav className="nav" aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#built">Built</a>
        <a href="#path">Path</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="hero-body">
        <h1 className="name">
          <span>Chaitanya</span>
          <span>Yendru</span>
        </h1>
        <p className="intro">
          I&rsquo;m an AI engineer in Atlanta. By day I build agents and decision systems for
          consumer credit at Atlanticus. After hours I make a board game about lying, a PDF
          reader for night owls, and a bill splitter that counts in cents.
        </p>
      </div>
      <p className="readout" aria-hidden="true">
        <span className="readout-count">{n} wave {n === 1 ? "source" : "sources"}</span>
        <span className="readout-hint">Tap the water to drop another</span>
      </p>
    </header>
  );
}

function Work() {
  return (
    <section id="work" className="section">
      <div className="section-head">
        <h2>Work</h2>
        <p>Atlanticus, since 2025. Systems I designed and built on the payments and servicing side of a credit card business.</p>
      </div>
      <div className="work-grid">
        {work.map((w) => (
          <article key={w.name} className="work">
            <h3>{w.name}</h3>
            <p>{w.body}</p>
            <ul className="stack">{w.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Built() {
  return (
    <section id="built" className="section">
      <div className="section-head">
        <h2>Built</h2>
        <p>Things I made on my own time. Each one gets its own interference pattern.</p>
      </div>
      <ol className="index">
        {built.map((p) => (
          <li key={p.name} className="row">
            <Signature name={p.name} />
            <div className="row-title">
              <h3>{p.name}</h3>
              <p className="row-kind">{p.kind}, {p.year}</p>
            </div>
            <div className="row-body">
              <p>{p.body}</p>
              <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              {(p.live || p.repo) ? (
                <p className="row-links">
                  {p.live && <Ext href={p.live} className="btn">{p.liveLabel}</Ext>}
                  {p.repo && <Ext href={p.repo} className="btn btn-quiet">Source</Ext>}
                </p>
              ) : (
                <p className="row-private">Private repository. Happy to walk through it.</p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="earlier">
        <h3>Earlier</h3>
        <ul>
          {earlier.map((e) => (
            <li key={e.name}><Ext href={e.repo}>{e.name}</Ext> <span>{e.note}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Path() {
  return (
    <section id="path" className="section">
      <div className="section-head">
        <h2>Path</h2>
        <p>Electronics first, then product engineering, then AI in finance.</p>
      </div>
      <ol className="timeline">
        {path.map((p) => (
          <li key={p.what}>
            <span className="when">{p.when}</span>
            <span className="what">{p.what}</span>
            <span className="where">{p.where}</span>
          </li>
        ))}
      </ol>
      <div className="split">
        <div>
          <h3>Papers</h3>
          <ul className="plain">
            {papers.map((p) => (
              <li key={p.title}>
                {p.href ? <Ext href={p.href}>{p.title}</Ext> : <span className="t">{p.title}</span>}
                <span className="venue">{p.venue}, co-author</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Writing</h3>
          <ul className="plain">
            {writing.map((p) => <li key={p.title}><Ext href={p.href}>{p.title}</Ext></li>)}
          </ul>
          <p className="more"><Ext href={links.medium}>More on Medium</Ext></p>
        </div>
      </div>
      <div className="words">
        {words.map((q) => (
          <figure key={q.who}>
            <blockquote>{q.quote}</blockquote>
            <figcaption>{q.who}, {q.role}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="contact">
      <h2>Say hello</h2>
      <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
      <p className="contact-links">
        <Ext href={links.github}>GitHub</Ext>
        <Ext href={links.linkedin}>LinkedIn</Ext>
        <a href={links.resume} download>Resume (PDF)</a>
      </p>
      <p className="colophon">Set in Syne and Newsreader. The water at the top is a WebGL ripple tank: every pixel adds up the waves from each source.</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to content</a>
      <Hero />
      <main>
        <Work />
        <Built />
        <Path />
      </main>
      <Contact />
    </>
  );
}
