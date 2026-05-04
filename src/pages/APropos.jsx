import { useEffect, useRef, useState } from "react";

/* ── inject Google Fonts ── */
if (!document.getElementById("emsi-fonts")) {
  const l = document.createElement("link");
  l.id = "emsi-fonts";
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500&display=swap";
  document.head.appendChild(l);
}

const STATS = [
  { value: 200, suffix: "+", label: "Entreprises partenaires" },
  { value: 5000, suffix: "+", label: "Étudiants inscrits" },
  { value: 1200, suffix: "+", label: "Offres publiées" },
  { value: 85, suffix: "%", label: "Taux de placement" },
];

const VALUES = [
  { num: "01", title: "Excellence", text: "Former les ingénieurs et managers de demain selon les standards les plus exigeants du marché marocain et international." },
  { num: "02", title: "Employabilité", text: "Connecter chaque étudiant aux opportunités réelles grâce à un réseau dense d'entreprises partenaires actives." },
  { num: "03", title: "Innovation", text: "Accompagner les mutations du marché en intégrant les compétences numériques les plus demandées." },
  { num: "04", title: "Proximité", text: "Une plateforme humaine, pensée par et pour la communauté EMSI — étudiants, alumni et recruteurs réunis." },
];

function useCountUp(target, suffix, trigger) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let cur = 0;
    const step = Math.ceil(target / 60);
    const id = setInterval(() => {
      cur = Math.min(cur + step, target);
      setVal(cur);
      if (cur >= target) clearInterval(id);
    }, 25);
    return () => clearInterval(id);
  }, [trigger, target]);
  return `${val}${suffix}`;
}

function StatCard({ value, suffix, label, dark }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const display = useCountUp(value, suffix, visible);
  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(44px, 6vw, 72px)", fontWeight: 900, color: dark ? "#4ade80" : "#1f7a3a", lineHeight: 1 }}>{display}</div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: dark ? "rgba(255,255,255,0.55)" : "#777", marginTop: "10px", letterSpacing: "1px", textTransform: "uppercase" }}>{label}</div>
    </div>
  );
}

function ValueCard({ num, title, text }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "48px 36px",
        background: hovered ? "#1f7a3a" : "#fff",
        transition: "background 0.3s",
        cursor: "default",
      }}
    >
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: hovered ? "rgba(255,255,255,0.5)" : "#aaa", marginBottom: "20px", letterSpacing: "3px" }}>{num}</div>
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700, margin: "0 0 16px", color: hovered ? "#fff" : "#111" }}>{title}</h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: hovered ? "rgba(255,255,255,0.8)" : "#555", lineHeight: 1.8, margin: 0, fontWeight: 300 }}>{text}</p>
    </div>
  );
}

export default function APropos() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#111", overflowX: "hidden" }}>

      {/* ── HERO ── */}
      <section style={{ position: "relative", padding: "72px 6vw 80px", minHeight: "88vh", display: "flex", alignItems: "flex-end" }}>

        <div style={{ position: "absolute", top: "48px", left: "6vw", display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ width: "28px", height: "2px", background: "#1f7a3a" }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "#1f7a3a", fontWeight: 500 }}>EMSI Platform — À propos</span>
        </div>

        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "clamp(200px, 36vw, 480px)", background: "#f0f8f2", borderLeft: "4px solid #1f7a3a", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: "88px", height: "88px", borderRadius: "50%", background: "#1f7a3a", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", boxShadow: "0 8px 32px rgba(31,122,58,0.25)" }}>
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                <circle cx="16" cy="15" r="6" fill="white"/>
                <circle cx="30" cy="15" r="6" fill="white" opacity="0.65"/>
                <circle cx="23" cy="30" r="6" fill="white" opacity="0.4"/>
                <path d="M8 40 Q22 30 36 40" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#1f7a3a", lineHeight: 1.3, marginBottom: "12px" }}>École Reconnue<br/>par l'État</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#666", lineHeight: 1.7 }}>Membre de Honoris<br/>United Universities</div>
          </div>
        </div>

        <div style={{ maxWidth: "700px", paddingRight: "clamp(200px, 40vw, 500px)" }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(48px, 8.5vw, 110px)", fontWeight: 900, lineHeight: 1.0, margin: "0 0 32px", letterSpacing: "-2px" }}>
            La plateforme<br/>
            des <span style={{ color: "#1f7a3a", fontStyle: "italic" }}>talents</span><br/>
            EMSI
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(15px, 1.8vw, 19px)", color: "#555", maxWidth: "460px", lineHeight: 1.8, fontWeight: 300, margin: "0 0 40px" }}>
            Première école d'ingénieurs privée au Maroc, l'EMSI connecte ses étudiants aux meilleures opportunités professionnelles du royaume.
          </p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a href="/offres" style={{ background: "#1f7a3a", color: "#fff", padding: "15px 34px", borderRadius: "3px", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "15px", textDecoration: "none" }}>Voir les offres →</a>
            <a href="/register" style={{ background: "transparent", color: "#111", padding: "15px 34px", borderRadius: "3px", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "15px", textDecoration: "none", border: "1.5px solid #ccc" }}>S'inscrire</a>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: "#111", padding: "72px 6vw" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "40px" }}>
          {STATS.map(s => <StatCard key={s.label} {...s} dark />)}
        </div>
      </section>

      {/* ── MISSION ── */}
      <section style={{ padding: "100px 6vw" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <div>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "#1f7a3a", fontWeight: 500 }}>Notre mission</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 900, margin: "16px 0 28px", lineHeight: 1.1, letterSpacing: "-1px" }}>
              Connecter le talent<br/>à l'opportunité
            </h2>
            <p style={{ fontSize: "16px", lineHeight: 1.9, color: "#444", fontWeight: 300, marginBottom: "20px" }}>
              EMSI Platform est née d'un constat : les étudiants méritent un accès direct, sans friction, aux meilleures entreprises du Maroc.
            </p>
            <p style={{ fontSize: "16px", lineHeight: 1.9, color: "#444", fontWeight: 300 }}>
              Stages, emplois, tendances du marché — tout est centralisé pour que chaque étudiant puisse se concentrer sur l'essentiel : son avenir.
            </p>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ background: "#f0f8f2", borderRadius: "6px", padding: "48px 40px", borderLeft: "4px solid #1f7a3a" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "72px", color: "#1f7a3a", lineHeight: 0.8, marginBottom: "20px" }}>"</div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontStyle: "italic", lineHeight: 1.65, color: "#222", margin: "0 0 28px" }}>
                Former les ingénieurs et managers capables de relever les défis du Maroc de demain.
              </p>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#1f7a3a", fontWeight: 500, letterSpacing: "2px", textTransform: "uppercase" }}>— Direction EMSI</div>
            </div>
            <div style={{ position: "absolute", bottom: "-16px", right: "-16px", width: "64px", height: "64px", background: "#1f7a3a", borderRadius: "3px", zIndex: -1 }} />
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section style={{ background: "#f7f7f5", padding: "100px 6vw" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "56px" }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "#1f7a3a", fontWeight: 500 }}>Nos valeurs</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 900, margin: "16px 0 0", letterSpacing: "-1px" }}>Ce qui nous définit</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2px", background: "#ddd" }}>
            {VALUES.map(v => <ValueCard key={v.num} {...v} />)}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#1f7a3a", padding: "100px 6vw" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "40px" }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 64px)", fontWeight: 900, color: "#fff", margin: "0 0 14px", lineHeight: 1.05, letterSpacing: "-1.5px" }}>
              Votre carrière<br/>commence ici.
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", color: "rgba(255,255,255,0.7)", fontWeight: 300, margin: 0 }}>
              Rejoignez la communauté EMSI Platform dès aujourd'hui.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <a href="/offres" style={{ background: "#fff", color: "#1f7a3a", padding: "16px 40px", borderRadius: "3px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "15px", textDecoration: "none", textAlign: "center", whiteSpace: "nowrap" }}>Voir les offres</a>
            <a href="/register" style={{ background: "transparent", color: "#fff", padding: "15px 40px", borderRadius: "3px", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "15px", textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.35)", textAlign: "center", whiteSpace: "nowrap" }}>S'inscrire gratuitement</a>
          </div>
        </div>
      </section>

    </div>
  );
}