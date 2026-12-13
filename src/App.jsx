import { useEffect, useRef, useState } from "react";
import Moss from "./Moss.jsx";
import {
  links, work, built, earlier, path, papers, writing, words, heroLines, tourLines, hand,
} from "./data.js";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Five quick taps on Moss anywhere sets off his trick.
let taps = [];
const countTap = () => {
  const now = Date.now();
  taps = [...taps.filter((t) => now - t < 2500), now];
  if (taps.length >= 5) { taps = []; window.dispatchEvent(new Event("moss-trick")); }
};
const burst = (x, y, kind = "leaf") =>
  window.dispatchEvent(new CustomEvent("fx-burst", { detail: { x, y, kind } }));

// Adds .is-in to [data-reveal] elements the first time they scroll into view.
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll("[data-reveal]")];
    if (reduceMotion()) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.35 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

// Particle bursts and the royal-flush trick, drawn above everything.
function Fx() {
  const [bits, setBits] = useState([]);
  const [flush, setFlush] = useState(0);
  useEffect(() => {
    if (reduceMotion()) return;
    let id = 0;
    const onBurst = (e) => {
      const { x, y, kind } = e.detail;
      const n = kind === "chip" ? 14 : 12;
      const made = Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
        const d = 60 + Math.random() * 90;
        return { id: ++id, x, y, kind, dx: Math.cos(a) * d, dy: Math.sin(a) * d - 40, r: Math.random() * 540 - 270 };
      });
      setBits((b) => [...b, ...made]);
      setTimeout(() => setBits((b) => b.filter((p) => !made.includes(p))), 1100);
    };
    const onTrick = () => { setFlush((f) => f + 1); };
    window.addEventListener("fx-burst", onBurst);
    window.addEventListener("moss-trick", onTrick);
    return () => { window.removeEventListener("fx-burst", onBurst); window.removeEventListener("moss-trick", onTrick); };
  }, []);
  useEffect(() => {
    if (!flush) return;
    const t = setTimeout(() => setFlush(0), 4200);
    return () => clearTimeout(t);
  }, [flush]);

  return (
    <div className="fx" aria-hidden="true">
      {bits.map((p) => (
        <span
          key={p.id}
          className={`bit bit-${p.kind}`}
          style={{ left: p.x, top: p.y, "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--r": `${p.r}deg` }}
        />
      ))}
      {flush > 0 && (
        <div className="flush" key={flush}>
          {["10", "J", "Q", "K", "A"].map((r, i) => (
            <span key={r} className="flush-card" style={{ "--i": i }}>
              <span className="card-corner">{r}<br />♠</span>
              <span className="card-suit">♠</span>
            </span>
          ))}
          <p className="flush-banner">Royal flush!</p>
          {Array.from({ length: 28 }, (_, i) => (
            <span key={i} className="rain" style={{ "--i": i, "--x": `${(i * 37) % 100}vw`, "--s": ["♠", "♥", "♦", "♣"][i % 4] }}>
              {["♠", "♥", "♦", "♣"][i % 4]}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

const Ext = ({ href, children, className }) => (
  <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
);

// Types a line out letter by letter, like a speech bubble in a comic.
function useTyped(text) {
  const [shown, setShown] = useState(reduceMotion() ? text : "");
  useEffect(() => {
    if (reduceMotion()) { setShown(text); return; }
    setShown("");
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [text]);
  return shown;
}

function Bubble({ text, className = "" }) {
  const typed = useTyped(text);
  return (
    <div className={`bubble ${className}`} aria-live="polite">
      <span className="bubble-ghost" aria-hidden="true">{text}</span>
      <span className="bubble-text">{typed}</span>
    </div>
  );
}

function Leaves() {
  return (
    <div className="leaves" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <svg key={i} className="leaf" viewBox="0 0 20 20" style={{ "--i": i }}>
          <path d="M2 18 C2 8 8 2 18 2 C18 12 12 18 2 18 Z" />
          <path d="M3 17 L16 4" />
        </svg>
      ))}
    </div>
  );
}

function Scenery() {
  return (
    <svg className="scenery" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="hill hill-3" d="M0 300 C200 220 380 260 560 210 C760 160 920 240 1100 200 C1260 165 1360 190 1440 180 V520 H0Z" />
      <path className="hill hill-2" d="M0 360 C160 320 300 350 470 310 C650 270 820 330 1000 300 C1180 270 1320 300 1440 280 V520 H0Z" />
      {/* tree line */}
      <g className="trees">
        {[80, 150, 230, 1180, 1250, 1330, 1400].map((x, i) => (
          <path key={x} d={`M${x} ${330 - (i % 3) * 18} l26 70 h-52z M${x} ${300 - (i % 3) * 18} l20 56 h-40z`} />
        ))}
      </g>
      <path className="hill hill-1" d="M0 430 C220 400 420 420 640 400 C860 380 1080 410 1440 390 V520 H0Z" />
    </svg>
  );
}

function Wall() {
  const stones = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 9; c++) {
      const x = c * 64 + (r % 2 ? 32 : 0) - 32;
      stones.push(<rect key={`${r}-${c}`} x={x + 2} y={r * 34 + 22} width="60" height="30" rx="7" />);
    }
  }
  return (
    <svg className="wall" viewBox="0 0 520 160" preserveAspectRatio="none" aria-hidden="true">
      <g className="stones">{stones}</g>
      <path className="wall-moss" d="M0 26 C40 10 70 30 110 18 C150 8 190 28 230 16 C270 6 320 26 360 14 C400 4 450 24 520 12 V30 H0Z" />
      <path className="vine" d="M120 24 C116 60 128 80 118 120" />
      <path className="vine" d="M392 20 C400 50 388 74 396 104" />
      <g className="vine-leaves">
        <ellipse cx="122" cy="62" rx="7" ry="4" transform="rotate(-30 122 62)" />
        <ellipse cx="116" cy="96" rx="7" ry="4" transform="rotate(25 116 96)" />
        <ellipse cx="396" cy="52" rx="7" ry="4" transform="rotate(30 396 52)" />
        <ellipse cx="392" cy="86" rx="7" ry="4" transform="rotate(-25 392 86)" />
      </g>
    </svg>
  );
}

function Hero({ heroRef }) {
  const [line, setLine] = useState(0);
  const [waving, setWaving] = useState(false);
  const [tricking, setTricking] = useState(false);
  useEffect(() => {
    const onTrick = () => { setTricking(true); setTimeout(() => setTricking(false), 1400); };
    window.addEventListener("moss-trick", onTrick);
    return () => window.removeEventListener("moss-trick", onTrick);
  }, []);
  const next = () => {
    countTap();
    setLine((l) => (l + 1) % heroLines.length);
    setWaving(true);
    setTimeout(() => setWaving(false), 900);
  };
  // Moss offers the next line on his own every so often, until the last one.
  useEffect(() => {
    if (reduceMotion() || line >= heroLines.length - 1) return;
    const id = setTimeout(() => setLine((l) => Math.min(l + 1, heroLines.length - 1)), 7000);
    return () => clearTimeout(id);
  }, [line]);

  return (
    <header
      className="hero"
      ref={heroRef}
      onPointerDown={(e) => { if (!e.target.closest("a, button, .moss")) burst(e.clientX, e.clientY, "leaf"); }}
    >
      <nav className="nav" aria-label="Chapters">
        <a className="brand" href="#top">cy</a>
        <span className="nav-links">
          <a href="#work">Day job</a>
          <a href="#built">Side quests</a>
          <a href="#path">Road so far</a>
          <a href="#contact">Say hello</a>
        </span>
      </nav>

      <div className="moon" aria-hidden="true" />
      <Scenery />
      <Leaves />

      <div className="hero-copy">
        <h1 className="name"><span>Chaitanya</span><span>Yendru</span></h1>
        <p className="tagline">Builds careful AI. Tells long stories. Bluffs only at the poker table.</p>
        <p className="lede">
          At Atlanticus I build agents that talk to credit card customers by voice, text and
          document, with a policy check behind every action they take. Away from work I write
          fiction, design games and look for greener places to sit.
        </p>
        <p className="cta">
          <a className="btn" href="#work">Take the tour</a>
          <a className="btn btn-quiet" href={links.resume} download>Resume (PDF)</a>
        </p>
      </div>

      <div className="perch">
        <Bubble text={heroLines[line]} className="bubble-hero" />
        <Moss
          pose={tricking ? "trick" : waving ? "wave" : "sit"}
          className="moss-hero"
          onClick={next}
          label="Moss, sitting on the wall. Press for the next line."
        />
        <Wall />
        <span className="perch-hint">Tap Moss to hear more</span>
      </div>
    </header>
  );
}

// Moss walks along the bottom of the screen as you scroll and talks about
// whichever chapter is on screen.
function Companion({ heroRef }) {
  const [on, setOn] = useState(false);
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState(1);
  const [x, setX] = useState(0);
  const [chapter, setChapter] = useState("work");
  const [talking, setTalking] = useState(true);
  const [dashing, setDashing] = useState(false);
  const [hop, setHop] = useState(false);
  const [tricking, setTricking] = useState(false);
  const [hidden, setHidden] = useState(() => {
    try { return sessionStorage.getItem("moss-hidden") === "1"; } catch { return false; }
  });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(!e.isIntersecting), { threshold: 0.15 });
    if (heroRef.current) io.observe(heroRef.current);
    const sections = [...document.querySelectorAll("[data-chapter]")];
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setChapter(e.target.dataset.chapter); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    sections.forEach((s) => so.observe(s));

    let lastY = window.scrollY, lastT = performance.now(), stop = 0, speed = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const now = performance.now();
      const v = Math.abs(y - lastY) / Math.max(now - lastT, 1);
      speed = speed * 0.6 + v * 0.4;
      lastT = now;
      setDashing(speed > 2.2);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setX(Math.max(0, Math.min(1, y / Math.max(max, 1))));
      if (y !== lastY) setFacing(y > lastY ? 1 : -1);
      lastY = y;
      if (!reduceMotion()) {
        setWalking(true);
        clearTimeout(stop);
        stop = setTimeout(() => { setWalking(false); setDashing(false); speed = 0; }, 220);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); so.disconnect(); window.removeEventListener("scroll", onScroll); clearTimeout(stop); };
  }, [heroRef]);

  useEffect(() => {
    const onTrick = () => { setTricking(true); setTalking(true); setTimeout(() => setTricking(false), 1400); };
    window.addEventListener("moss-trick", onTrick);
    return () => window.removeEventListener("moss-trick", onTrick);
  }, []);

  // Speak up (with a little hop) when a new chapter comes into view, then go
  // quiet so the text stays readable.
  useEffect(() => {
    if (!on) return;
    setTalking(true);
    if (!reduceMotion()) { setHop(true); setTimeout(() => setHop(false), 650); }
    const id = setTimeout(() => setTalking(false), 7000);
    return () => clearTimeout(id);
  }, [chapter, on]);

  if (hidden) return null;
  const hide = () => { setHidden(true); try { sessionStorage.setItem("moss-hidden", "1"); } catch { /* private mode */ } };

  return (
    <aside className={`companion ${on ? "is-on" : ""}`} style={{ "--x": x }} aria-label="Tour guide">
      <div className="companion-inner">
        <div className={`companion-bubble ${talking ? "is-talking" : ""}`}>
          <Bubble text={tourLines[chapter]} />
          <button className="bubble-close" onClick={hide} aria-label="Send Moss home">×</button>
        </div>
        <Moss
          pose={tricking ? "trick" : dashing ? "dash" : walking ? "walk" : "idle"}
          facing={facing}
          className={`moss-walker ${hop ? "is-hopping" : ""}`}
          onClick={() => { countTap(); setTalking((t) => !t); }}
          label="Moss, your guide. Press to hear what he says about this chapter."
        />
      </div>
    </aside>
  );
}

function Chapter({ id, title, note, children }) {
  return (
    <section id={id} className="chapter" data-chapter={id}>
      <div className="chapter-head" data-reveal>
        <h2>
          <span className="h2-text">{title}</span>
          <svg className="brush" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 16 C60 6 120 20 180 10 C220 4 260 14 296 8" pathLength="1" />
          </svg>
        </h2>
        <p>{note}</p>
      </div>
      {children}
    </section>
  );
}

const Card = ({ rank }) => {
  const suit = rank.slice(-1);
  const red = suit === "♥" || suit === "♦";
  return (
    <span className={`card ${red ? "card-red" : ""}`} data-reveal aria-hidden="true">
      <span className="card-corner">{rank.slice(0, -1)}<br />{suit}</span>
      <span className="card-suit">{suit}</span>
    </span>
  );
};

export default function App() {
  const heroRef = useRef(null);
  useReveal();
  return (
    <>
      <a className="skip" href="#work">Skip to content</a>
      <div id="top" />
      <Hero heroRef={heroRef} />
      <main>
        <Chapter id="work" title="The day job" note="Atlanticus, since 2025. AI and payments systems for a credit card business, where every answer has to be right and every action has to be allowed.">
          <div className="work-grid">
            {work.map((w) => (
              <article key={w.name} className="work">
                <h3>{w.name}</h3>
                <p>{w.body}</p>
                <ul className="stack">{w.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              </article>
            ))}
          </div>
        </Chapter>

        <Chapter id="built" title="Side quests" note="Things I made on my own time, dealt in the order I'd play them.">
          <ol className="index">
            {built.map((p, i) => (
              <li key={p.name} className="row">
                <Card rank={hand[i % hand.length]} />
                <div className="row-title">
                  <h3>{p.name}</h3>
                  <p className="row-kind">{p.kind}, {p.year}</p>
                </div>
                <div className="row-body">
                  <p>{p.body}</p>
                  <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  {p.live || p.repo ? (
                    <p className="row-links">
                      {p.live && <Ext href={p.live} className="btn">{p.liveLabel}</Ext>}
                      {p.repo && <Ext href={p.repo} className="btn btn-quiet">Source</Ext>}
                    </p>
                  ) : (
                    <p className="row-private">Private repository. Happy to walk you through it.</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <div className="earlier">
            <h3>Earlier hands</h3>
            <ul>
              {earlier.map((e) => (
                <li key={e.name}><Ext href={e.repo}>{e.name}</Ext> <span>{e.note}</span></li>
              ))}
            </ul>
          </div>
        </Chapter>

        <Chapter id="path" title="The road so far" note="Circuits first, then products, then AI in finance.">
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
                    {p.href ? <Ext href={p.href}>{p.title}</Ext> : <span>{p.title}</span>}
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
        </Chapter>
      </main>

      <footer id="contact" className="contact" data-chapter="contact">
        <h2>Say hello</h2>
        <a
          className="mail"
          href={`mailto:${links.email}`}
          aria-label={links.email}
          onPointerEnter={(e) => { const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width * 0.5, r.top + r.height * 0.5, "chip"); }}
        >
          {[...links.email].map((ch, i) => (
            <span key={i} className="mail-ch" style={{ "--i": i }} aria-hidden="true">{ch}</span>
          ))}
        </a>
        <p className="contact-links">
          <Ext href={links.github}>GitHub</Ext>
          <Ext href={links.linkedin}>LinkedIn</Ext>
          <a href={links.resume} download>Resume (PDF)</a>
        </p>
      </footer>

      <Companion heroRef={heroRef} />
      <Fx />
    </>
  );
}
