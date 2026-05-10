import { useState } from "react";

const MENTORS = [
  {
    id: 1,
    name: "Amina Benjelloun",
    availability: "2 soirs/semaine",
    subtitle: "Informatique & Data • Promo 2019",
    description: "Ancienne ingénieure data et experte en IA. Disponible pour conseiller sur les parcours Data Science et Machine Learning.",
    email: "amina.benjelloun@emsi.ma"
  },
  {
    id: 2,
    name: "Youssef El Hage",
    availability: "En semaine après 18h",
    subtitle: "Génie Logiciel • Promo 2018",
    description: "Mentor pour étudiants en développement web et architecture logicielle. Passionné par les startups tech.",
    email: "youssef.elhage@emsi.ma"
  },
  {
    id: 3,
    name: "Sofia Oulad Said",
    availability: "Samedi matin",
    subtitle: "Cybersécurité • Promo 2020",
    description: "Consultante en sécurité des systèmes d'information, je guide les étudiants vers les métiers de la cybersécurité et du cloud.",
    email: "sofia.ouladsaid@emsi.ma"
  }
];

export default function Mentorat() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMentor, setSelectedMentor] = useState("");

  const filteredMentors = MENTORS.filter(mentor => 
    mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main style={{ padding: "60px 20px", maxWidth: "1000px", margin: "0 auto", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      
      {/* Top 2 Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "24px", marginBottom: "48px" }}>
        
        <div style={{ background: "#fff", padding: "40px", borderRadius: "16px", border: "1px solid #f0f0f0", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "20px", color: "#111" }}>Pourquoi ce module ?</h2>
          <p style={{ fontSize: "15px", color: "#444", lineHeight: 1.7, marginBottom: "20px" }}>
            Les alumni partagent leur expérience et ouvrent des portes aux étudiants. Ce module permet de connecter un ancien lauréat EMSI avec un étudiant qui souhaite un conseil sur une filière, un parcours ou un projet professionnel.
          </p>
          <ul style={{ paddingLeft: "24px", color: "#444", fontSize: "15px", lineHeight: 1.8, margin: 0 }}>
            <li style={{ marginBottom: "8px" }}>Renforcement du réseau EMSI</li>
            <li style={{ marginBottom: "8px" }}>Conseils personnalisés par domaine</li>
            <li style={{ marginBottom: "8px" }}>Accompagnement pratique pour l'orientation</li>
            <li>Transmission d'expérience entre générations</li>
          </ul>
        </div>

        <div style={{ background: "#fff", padding: "40px", borderRadius: "16px", border: "1px solid #f0f0f0", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "20px", color: "#111" }}>Comment contribuer ?</h2>
          <ul style={{ listStyleType: "none", padding: 0, color: "#444", fontSize: "15px", lineHeight: 1.8, marginBottom: "24px", margin: 0 }}>
            <li style={{ marginBottom: "16px" }}>- Si vous êtes alumni, inscrivez-vous comme mentor et indiquez vos domaines d'expertise.</li>
            <li style={{ marginBottom: "24px" }}>- Si vous êtes étudiant, recherchez un mentor, posez une question courte et lancez la conversation.</li>
          </ul>
          <p style={{ fontSize: "15px", fontWeight: 700, color: "#1a6b3c", lineHeight: 1.6, margin: 0 }}>
            Ce service est destiné aux étudiants et aux anciens EMSI qui veulent créer une communauté d'entraide.
          </p>
        </div>

      </div>

      {/* Mentor Search */}
      <div style={{ marginBottom: "48px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "24px", color: "#111" }}>Trouver un mentor</h2>
        <div style={{ marginBottom: "32px" }}>
          <label style={{ display: "block", fontSize: "14px", color: "#555", marginBottom: "10px", fontWeight: 500 }}>Rechercher par domaine ou nom</label>
          <input 
            type="text" 
            placeholder="Ex: Data, Génie Logiciel..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #e0e0e0", fontSize: "15px", outline: "none", transition: "border-color 0.2s" }}
            onFocus={(e) => e.target.style.borderColor = "#1a6b3c"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
        </div>

        {/* Mentor List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {filteredMentors.map(mentor => (
            <div key={mentor.id} style={{ background: "#fff", padding: "32px", borderRadius: "16px", border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#111", margin: 0 }}>{mentor.name}</h3>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#1a6b3c" }}>{mentor.availability}</span>
              </div>
              <p style={{ fontSize: "14px", color: "#666", marginBottom: "20px", marginTop: 0 }}>{mentor.subtitle}</p>
              <p style={{ fontSize: "14px", color: "#333", lineHeight: 1.6, marginBottom: "24px" }}>{mentor.description}</p>
              <div style={{ display: "inline-block", padding: "8px 16px", borderRadius: "100px", border: "1px solid #1a6b3c", color: "#1a6b3c", fontSize: "13px", fontWeight: 600 }}>
                {mentor.email}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Request Form */}
      <div>
        <h2 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "24px", color: "#111" }}>Envoyer une demande</h2>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "800px" }}>
          <div>
            <label style={{ display: "block", fontSize: "14px", color: "#555", marginBottom: "10px", fontWeight: 500 }}>Mentor sélectionné</label>
            <select 
              value={selectedMentor}
              onChange={(e) => setSelectedMentor(e.target.value)}
              style={{ width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #e0e0e0", fontSize: "15px", outline: "none", backgroundColor: "#fff", cursor: "pointer", transition: "border-color 0.2s" }}
              onFocus={(e) => e.target.style.borderColor = "#1a6b3c"}
              onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
            >
              <option value="">Choisir un mentor</option>
              {MENTORS.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "14px", color: "#555", marginBottom: "10px", fontWeight: 500 }}>Sujet</label>
            <input 
              type="text" 
              placeholder="Ex: Conseils sur une filière, projet ou stage" 
              style={{ width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #e0e0e0", fontSize: "15px", outline: "none", transition: "border-color 0.2s" }}
              onFocus={(e) => e.target.style.borderColor = "#1a6b3c"}
              onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "14px", color: "#555", marginBottom: "10px", fontWeight: 500 }}>Message</label>
            <textarea 
              placeholder="Expliquez brièvement votre demande..." 
              rows={5}
              style={{ width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #e0e0e0", fontSize: "15px", outline: "none", resize: "vertical", transition: "border-color 0.2s" }}
              onFocus={(e) => e.target.style.borderColor = "#1a6b3c"}
              onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
            />
          </div>

          <button style={{ alignSelf: "flex-start", background: "#1a6b3c", color: "#fff", border: "none", padding: "14px 32px", borderRadius: "100px", fontSize: "15px", fontWeight: 600, cursor: "pointer", marginTop: "8px", transition: "opacity 0.2s" }} onMouseOver={(e) => e.target.style.opacity = "0.9"} onMouseOut={(e) => e.target.style.opacity = "1"}>
            Envoyer
          </button>
        </div>
      </div>

    </main>
  );
}
