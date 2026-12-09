"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding as w } from "../lib/config";
import { Mandala, Toran, Bell, Divider, Sparkles } from "../components/ornaments";

gsap.registerPlugin(ScrollTrigger);

const pad = (n) => String(n).padStart(2, "0");
const Letters = ({ text }) => text.split("").map((c, i) => <span className="ch" key={i}>{c}</span>);

function Frame({ name, photo }) {
  return (
    <figure className="reveal">
      <div className="frame">
        <span className="init script foil">{name[0]}</span>
        {photo && <img src={photo} alt={name} onError={(e) => (e.currentTarget.style.display = "none")} />}
      </div>
      <figcaption><b className="script foil">{name}</b></figcaption>
    </figure>
  );
}

export default function Page() {
  const root = useRef(null);
  const audio = useRef(null);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [guest, setGuest] = useState("");
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [rsvp, setRsvp] = useState({ name: "", event: w.events[2].name, people: "2" });

  useEffect(() => {
    const g = new URLSearchParams(window.location.search).get("guest");
    if (g) { setGuest(g); setRsvp((r) => ({ ...r, name: g })); }
  }, []);
  useEffect(() => { document.body.classList.toggle("locked", !opened); }, [opened]);
  useEffect(() => {
    const tick = () => {
      const t = Math.max(0, new Date(w.date) - Date.now()) / 1000;
      setLeft({ d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: Math.floor(t % 60) });
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!opened) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // 1. Doors open (pinned hero), names rise letter by letter, mandala turns
      gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "+=110%", scrub: 0.6, pin: true } })
        .to(".door.l", { xPercent: -100, ease: "power2.inOut" }, 0)
        .to(".door.r", { xPercent: 100, ease: "power2.inOut" }, 0)
        .from(".ch", { yPercent: 90, opacity: 0, stagger: 0.05, ease: "power2.out" }, 0.25)
        .from(".hero-names .w, .hero-names .date", { opacity: 0, y: 20 }, 0.7)
        .fromTo(".hero-m", { scale: 0.6, rotation: 0 }, { scale: 1.05, rotation: 120, ease: "none" }, 0)
        .to(".hint", { opacity: 0 }, 0);

      // 2. Events: pinned horizontal scroll
      const track = document.querySelector(".track");
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth), ease: "none",
        scrollTrigger: { trigger: ".events-h", start: "top top", end: () => "+=" + track.scrollWidth, scrub: true, pin: true, invalidateOnRefresh: true },
      });

      // 3. Mandalas keep turning with scroll
      gsap.utils.toArray(".mandala-bg").forEach((el, i) =>
        gsap.to(el, { rotation: i % 2 ? -200 : 200, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

      // 4. Photo frames open like arches, text reveals, progress bar
      gsap.utils.toArray(".frame, .shot").forEach((el) =>
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: true } }));
      gsap.utils.toArray(".reveal").forEach((el) =>
        gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.2 } });
    }, root);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [opened]);

  const open = () => {
    audio.current?.play().then(() => setPlaying(true)).catch(() => {});
    gsap.to(".gate", { opacity: 0, scale: 1.25, duration: 1, ease: "power2.in", onComplete: () => setOpened(true) });
  };
  const toggleMusic = () => {
    const a = audio.current; if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {}); else { a.pause(); setPlaying(false); }
  };
  const send = (e) => {
    e.preventDefault();
    const msg = `Hello! This is ${rsvp.name}. I will attend ${rsvp.event} with ${rsvp.people} guest(s). (${w.groom} weds ${w.bride})`;
    window.open(`https://wa.me/${w.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <main ref={root}>
      <Sparkles />
      <audio ref={audio} src={w.music} loop preload="auto" />
      {opened && <div className="progress" />}
      {opened && <button className="music" onClick={toggleMusic} aria-label={playing ? "Pause music" : "Play music"}>{playing ? "♪" : "✕"}</button>}

      {!opened && (
        <div className="gate">
          <Mandala className="mandala" />
          <p className="deva ganesh">॥ श्री गणेशाय नमः ॥</p>
          <h1 className="script foil">{w.groom}<small>and</small>{w.bride}</h1>
          <p className="muted">{guest ? `Dear ${guest}, you are invited` : "You are invited"}</p>
          <button className="btn" onClick={open}>Open the invitation</button>
        </div>
      )}

      <div className="hero">
        <Mandala className="hero-m" />
        <div className="hero-names">
          <h1 className="n script foil"><Letters text={w.groom} /></h1>
          <span className="w">weds</span>
          <h1 className="n script foil"><Letters text={w.bride} /></h1>
          <p className="date">{w.heroDate}</p>
        </div>
        <div className="door l"><i /></div>
        <div className="door r"><i /></div>
        <Toran />
        <Bell side="a" /><Bell side="b" /><Bell side="c" /><Bell side="d" />
        <p className="hint">Scroll to open the doors</p>
      </div>

      <section>
        <Mandala className="mandala-bg" />
        <p className="deva ganesh reveal">{w.shloka}</p>
        <Divider />
        <p className="reveal">{w.invite}</p>
        <h2 className="foil reveal" style={{ marginTop: "1.6rem" }}>{w.groom}</h2>
        <p className="muted reveal">{w.groomParents}</p>
        <p className="reveal" style={{ fontStyle: "italic", margin: ".8rem 0" }}>with</p>
        <h2 className="foil reveal">{w.bride}</h2>
        <p className="muted reveal">{w.brideParents}</p>
      </section>

      <section>
        <h2 className="foil reveal">Meet the couple</h2>
        <div className="duo">
          <Frame name={w.groom} photo={w.groomPhoto} />
          <Frame name={w.bride} photo={w.bridePhoto} />
        </div>
      </section>

      <section className="events-h">
        <h2 className="foil">A journey of celebration</h2>
        <div className="track">
          {w.events.map((ev) => (
            <article className="arch" key={ev.name}>
              <span className="ic">{ev.icon}</span>
              <h3 className="script foil">{ev.name}</h3>
              <p>{ev.when}</p>
              <p className="muted">{ev.time}</p>
              <p className="muted">{ev.place}</p>
            </article>
          ))}
        </div>
      </section>

      {w.gallery.length > 0 && (
        <section>
          <h2 className="foil reveal">Our moments</h2>
          <div className="shots">{w.gallery.map((src) => <img className="shot" key={src} src={src} alt="" />)}</div>
        </section>
      )}

      <section>
        <Mandala className="mandala-bg" />
        <h2 className="foil reveal">The countdown to forever begins</h2>
        <div className="count reveal">
          <div><b>{pad(left.d)}</b><span>Days</span></div>
          <div><b>{pad(left.h)}</b><span>Hours</span></div>
          <div><b>{pad(left.m)}</b><span>Minutes</span></div>
          <div><b>{pad(left.s)}</b><span>Seconds</span></div>
        </div>
      </section>

      <section>
        <div className="glass reveal">
          <h2 className="foil">Looking forward to seeing you</h2>
          <p>{w.venue.name}</p>
          <p className="muted">{w.venue.address}</p>
          <p style={{ marginTop: "1rem" }}><a className="link" href={w.venue.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a></p>
        </div>
      </section>

      <section className="foot">
        <div className="glass reveal">
          <h2 className="foil">Please confirm your presence</h2>
          <form onSubmit={send}>
            <input required placeholder="Your name" value={rsvp.name} onChange={(e) => setRsvp({ ...rsvp, name: e.target.value })} />
            <select value={rsvp.event} onChange={(e) => setRsvp({ ...rsvp, event: e.target.value })}>
              {w.events.map((ev) => <option key={ev.name}>{ev.name}</option>)}
            </select>
            <select value={rsvp.people} onChange={(e) => setRsvp({ ...rsvp, people: e.target.value })}>
              {Array.from({ length: 20 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1} {i ? "people" : "person"}</option>)}
            </select>
            <button className="btn" type="submit">Send on WhatsApp</button>
          </form>
        </div>
        <Divider />
        <p className="script foil" style={{ fontSize: "2.4rem" }}>{w.groom} &amp; {w.bride}</p>
      </section>
    </main>
  );
}
