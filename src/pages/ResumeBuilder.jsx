import { useState, useRef, useEffect } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import axiosClient from "../api/axiosClient";
import "./Offres.css";

export default function ResumeBuilder() {
  const [resume, setResume] = useState({
    fullName: "",
    email: "",
    phone: "",
    filiere: "",
    about: "",
    experience: [{ company: "", position: "", duration: "", description: "" }],
    skills: "",
    languages: "",
    motivationLetter: "",
  });

  const [previewMode, setPreviewMode] = useState(false);
  const cvRef = useRef(null);
  const letterRef = useRef(null);

  // Chatbot State
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      from: "bot",
      text: "Bonjour ! Je suis votre Assistant IA. Je peux vous aider à rédiger votre section 'À propos', trouver les bonnes compétences, ou générer une lettre de motivation complète sur mesure !",
    },
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatMessagesEndRef = useRef(null);

  useEffect(() => {
    chatMessagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResume((prev) => ({ ...prev, [name]: value }));
  };

  const handleExperienceChange = (index, field, value) => {
    const newExp = [...resume.experience];
    newExp[index][field] = value;
    setResume((prev) => ({ ...prev, experience: newExp }));
  };

  const addExperience = () => {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { company: "", position: "", duration: "", description: "" },
      ],
    }));
  };

  const removeExperience = (index) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  const downloadPDF = async () => {
    if (!resume.fullName || !resume.email) {
      alert("Veuillez remplir au moins le nom et l'email");
      return;
    }

    try {
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;

      // Capture CV
      const cvElement = cvRef.current;
      const cvCanvas = await html2canvas(cvElement, { scale: 2 });
      const cvImgData = cvCanvas.toDataURL("image/png");
      const cvImgHeight = (cvCanvas.height * imgWidth) / cvCanvas.width;
      pdf.addImage(cvImgData, "PNG", 0, 0, imgWidth, cvImgHeight);

      // Capture Motivation Letter if it exists
      if (resume.motivationLetter && letterRef.current) {
        pdf.addPage();
        const letterElement = letterRef.current;
        const letterCanvas = await html2canvas(letterElement, { scale: 2 });
        const letterImgData = letterCanvas.toDataURL("image/png");
        const letterImgHeight = (letterCanvas.height * imgWidth) / letterCanvas.width;
        pdf.addImage(letterImgData, "PNG", 0, 0, imgWidth, letterImgHeight);
      }

      pdf.save(`CV_${resume.fullName.replace(/\s+/g, "_")}.pdf`);
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      alert("Erreur lors de la création du PDF");
    }
  };

  const saveToProfile = async () => {
    if (!resume.fullName || !resume.email) {
      alert("Veuillez remplir au moins le nom et l'email");
      return;
    }
    try {
      await axiosClient.post("/save-cv", { cv_json: resume });
      alert("CV et Lettre enregistrés sur votre profil !");
    } catch (error) {
      console.error("Erreur sauvegarde CV:", error);
      alert("Erreur lors de l'enregistrement sur le profil.");
    }
  };

  const sendChatMessage = async (presetMessage = null) => {
    const msg = presetMessage || chatInput.trim();
    if (!msg) return;
    if (!presetMessage) setChatInput("");

    setChatMessages((prev) => [...prev, { from: "user", text: msg }]);
    setIsChatLoading(true);

    try {
      const response = await axiosClient.post("/chatbot", { message: msg });
      setChatMessages((prev) => [...prev, { from: "bot", text: response.data.reply }]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        { from: "bot", text: "Désolé, une erreur est survenue avec l'IA." },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const promptGenerateLetter = () => {
    const prompt = `Je suis étudiant(e) en ${resume.filiere || "ingénierie"}. Mes compétences sont : ${resume.skills || "diverses"}. Rédige-moi une lettre de motivation professionnelle et bien structurée pour une demande de stage. Formatte le texte de manière claire.`;
    sendChatMessage(prompt);
  };

  const promptImproveAbout = () => {
    const prompt = `Améliore cette section 'À propos' pour mon CV : "${resume.about || "Je suis à la recherche d'un stage."}". Rends-la plus professionnelle et percutante.`;
    sendChatMessage(prompt);
  };

  const applyBotResponseToField = (field, text) => {
    setResume((prev) => ({ ...prev, [field]: text }));
    alert(`Le texte a été appliqué à la section : ${field}`);
  };

  return (
    <main className="page" style={{ position: "relative", minHeight: "100vh" }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Générateur de CV & Lettre de Motivation</h1>
          <p className="page-sub">Remplissez vos informations, faites-vous aider par l'IA et générez un CV et une lettre aux couleurs de l'EMSI</p>
        </div>
      </div>
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: previewMode ? "1fr" : "1fr 1fr",
            gap: "32px",
            marginBottom: "24px",
          }}
        >
          {/* Formulaire */}
          {!previewMode && (
            <div>
              <h2 style={{ fontSize: "18px", marginBottom: "20px", color: "#1a6b3c", fontWeight: 700 }}>
                Vos Informations
              </h2>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#333" }}>
                  Nom complet *
                </label>
                <input
                  name="fullName"
                  value={resume.fullName}
                  onChange={handleInputChange}
                  placeholder="Jean Dupont"
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px" }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#333" }}>
                    Email *
                  </label>
                  <input
                    name="email"
                    value={resume.email}
                    onChange={handleInputChange}
                    placeholder="jean@example.com"
                    type="email"
                    style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#333" }}>
                    Téléphone
                  </label>
                  <input
                    name="phone"
                    value={resume.phone}
                    onChange={handleInputChange}
                    placeholder="+212 6XX XXX XXX"
                    style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px" }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#333" }}>
                  Filière / Spécialité
                </label>
                <input
                  name="filiere"
                  value={resume.filiere}
                  onChange={handleInputChange}
                  placeholder="ex: Informatique & Réseaux"
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px" }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#333" }}>
                  À Propos
                </label>
                <textarea
                  name="about"
                  value={resume.about}
                  onChange={handleInputChange}
                  placeholder="Décrivez vos objectifs et motivations..."
                  rows="3"
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px", fontFamily: "inherit" }}
                />
              </div>

              <h3 style={{ fontSize: "16px", marginBottom: "12px", color: "#1a6b3c", fontWeight: 700 }}>
                Expérience
              </h3>
              {resume.experience.map((exp, idx) => (
                <div key={idx} style={{ marginBottom: "16px", padding: "12px", border: "1.5px solid #f0f0f0", borderRadius: "8px", background: "#fafafa" }}>
                  <input
                    placeholder="Entreprise"
                    value={exp.company}
                    onChange={(e) => handleExperienceChange(idx, "company", e.target.value)}
                    style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "6px", border: "1px solid #e0e0e0", fontSize: "13px" }}
                  />
                  <input
                    placeholder="Poste"
                    value={exp.position}
                    onChange={(e) => handleExperienceChange(idx, "position", e.target.value)}
                    style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "6px", border: "1px solid #e0e0e0", fontSize: "13px" }}
                  />
                  <input
                    placeholder="Durée (ex: Jan 2023 - Juin 2023)"
                    value={exp.duration}
                    onChange={(e) => handleExperienceChange(idx, "duration", e.target.value)}
                    style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "6px", border: "1px solid #e0e0e0", fontSize: "13px" }}
                  />
                  <textarea
                    placeholder="Description du poste..."
                    value={exp.description}
                    onChange={(e) => handleExperienceChange(idx, "description", e.target.value)}
                    rows="2"
                    style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "6px", border: "1px solid #e0e0e0", fontSize: "13px", fontFamily: "inherit" }}
                  />
                  {resume.experience.length > 1 && (
                    <button
                      onClick={() => removeExperience(idx)}
                      style={{ background: "#ff6b6b", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontSize: "12px" }}
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addExperience}
                style={{ background: "#1a6b3c", color: "#fff", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: 600, marginBottom: "20px" }}
              >
                + Ajouter une expérience
              </button>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#333" }}>
                  Compétences (séparées par des virgules)
                </label>
                <textarea
                  name="skills"
                  value={resume.skills}
                  onChange={handleInputChange}
                  placeholder="JavaScript, React, Python, SQL, ..."
                  rows="2"
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px", fontFamily: "inherit" }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#333" }}>
                  Langues
                </label>
                <input
                  name="languages"
                  value={resume.languages}
                  onChange={handleInputChange}
                  placeholder="Français (Natif), Anglais (Courant), ..."
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px" }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#333" }}>
                  <span>Lettre de Motivation</span>
                </label>
                <textarea
                  name="motivationLetter"
                  value={resume.motivationLetter}
                  onChange={handleInputChange}
                  placeholder="Rédigez ou collez votre lettre de motivation ici..."
                  rows="8"
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px", fontFamily: "inherit" }}
                />
              </div>

            </div>
          )}

          {/* Prévisualisation */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div
              ref={cvRef}
              style={{ background: "#fff", padding: "40px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", fontFamily: "Arial, sans-serif", lineHeight: 1.6, color: "#333" }}
            >
              <div style={{ borderBottom: "3px solid #1a6b3c", paddingBottom: "16px", marginBottom: "24px" }}>
                <h1 style={{ fontSize: "28px", margin: "0 0 4px", color: "#1a6b3c", fontWeight: 700 }}>
                  {resume.fullName || "Votre Nom"}
                </h1>
                <div style={{ fontSize: "13px", color: "#666" }}>
                  {resume.email && <span>{resume.email}</span>}
                  {resume.phone && <span> • {resume.phone}</span>}
                  {resume.filiere && <span> • {resume.filiere}</span>}
                </div>
              </div>

              {resume.about && (
                <div style={{ marginBottom: "20px" }}>
                  <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#1a6b3c", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
                    Profil
                  </h3>
                  <p style={{ fontSize: "13px", margin: "0" }}>{resume.about}</p>
                </div>
              )}

              {resume.experience.some((e) => e.company || e.position) && (
                <div style={{ marginBottom: "20px" }}>
                  <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#1a6b3c", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px" }}>
                    Expérience
                  </h3>
                  {resume.experience
                    .filter((e) => e.company || e.position)
                    .map((exp, idx) => (
                      <div key={idx} style={{ marginBottom: "12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <strong style={{ fontSize: "13px", color: "#1a6b3c" }}>{exp.position || "Poste"}</strong>
                          <span style={{ fontSize: "12px", color: "#666" }}>{exp.duration}</span>
                        </div>
                        <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>{exp.company}</div>
                        <p style={{ fontSize: "12px", margin: "0", color: "#555" }}>{exp.description}</p>
                      </div>
                    ))}
                </div>
              )}

              {resume.skills && (
                <div style={{ marginBottom: "20px" }}>
                  <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#1a6b3c", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
                    Compétences
                  </h3>
                  <p style={{ fontSize: "13px", margin: "0" }}>{resume.skills}</p>
                </div>
              )}

              {resume.languages && (
                <div>
                  <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#1a6b3c", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
                    Langues
                  </h3>
                  <p style={{ fontSize: "13px", margin: "0" }}>{resume.languages}</p>
                </div>
              )}

              <div style={{ marginTop: "32px", paddingTop: "16px", borderTop: "1px solid #e0e0e0", fontSize: "11px", color: "#999", textAlign: "center" }}>
                Généré via EMSI Platform • {new Date().getFullYear()}
              </div>
            </div>

            {/* Motivation Letter Preview */}
            {resume.motivationLetter && (
              <div
                ref={letterRef}
                style={{ background: "#fff", padding: "40px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", fontFamily: "Arial, sans-serif", lineHeight: 1.6, color: "#333", minHeight: "297mm" }}
              >
                <div style={{ marginBottom: "40px" }}>
                  <h1 style={{ fontSize: "20px", margin: "0 0 4px", color: "#333", fontWeight: 700 }}>
                    {resume.fullName || "Votre Nom"}
                  </h1>
                  <div style={{ fontSize: "13px", color: "#666" }}>
                    {resume.email && <div>{resume.email}</div>}
                    {resume.phone && <div>{resume.phone}</div>}
                  </div>
                </div>

                <div style={{ textAlign: "right", marginBottom: "40px", fontSize: "13px" }}>
                  <strong>Objet:</strong> Candidature pour un poste / stage
                </div>

                <div style={{ whiteSpace: "pre-wrap", fontSize: "14px", color: "#333" }}>
                  {resume.motivationLetter}
                </div>

                <div style={{ marginTop: "60px", fontSize: "14px" }}>
                  Cordialement,<br /><br />
                  <strong>{resume.fullName}</strong>
                </div>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button
            onClick={() => setPreviewMode(!previewMode)}
            style={{ background: "#f0f0f0", color: "#333", border: "none", padding: "12px 24px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: 600 }}
          >
            {previewMode ? "✎ Éditer" : "👁 Aperçu"}
          </button>
          <button
            onClick={downloadPDF}
            style={{ background: "#1a6b3c", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: 600 }}
          >
            ⬇ Télécharger PDF (CV {resume.motivationLetter ? "+ Lettre" : ""})
          </button>
          <button
            onClick={saveToProfile}
            style={{ background: "#1a6b3c", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: 600 }}
          >
            💾 Enregistrer sur mon profil
          </button>
        </div>
      </section>

      {/* AI Assistant Modal/Sidebar */}
      <button
        onClick={() => setShowChat(!showChat)}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "#1D9E75",
          color: "#fff",
          border: "none",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 4px 20px rgba(29,158,117,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 0.2s",
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
      >
        {showChat ? "✕" : "💬"}
      </button>

      {showChat && (
        <div
          style={{
            position: "fixed", bottom: "90px", right: "24px", width: "380px", height: "550px", background: "#fff",
            borderRadius: "16px", boxShadow: "0 8px 40px rgba(0,0,0,0.2)", zIndex: 9999, display: "flex",
            flexDirection: "column", border: "1px solid #e0e0e0", overflow: "hidden"
          }}
        >
          <div style={{ background: "linear-gradient(135deg, #1D9E75, #126d4f)", padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "20px" }}>✨</span>
              <span style={{ fontWeight: 700 }}>Assistant CV & Lettre</span>
            </div>
            <button onClick={() => setShowChat(false)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: "18px" }}>✕</button>
          </div>

          {/* Quick Actions */}
          <div style={{ padding: "12px", background: "#f8f9fa", borderBottom: "1px solid #e0e0e0", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              onClick={promptGenerateLetter}
              style={{ background: "#fff", border: "1px solid #1D9E75", color: "#1D9E75", padding: "6px 10px", borderRadius: "12px", fontSize: "12px", cursor: "pointer" }}
            >
              📝 Rédiger ma lettre
            </button>
            <button
              onClick={promptImproveAbout}
              style={{ background: "#fff", border: "1px solid #1D9E75", color: "#1D9E75", padding: "6px 10px", borderRadius: "12px", fontSize: "12px", cursor: "pointer" }}
            >
              ✨ Améliorer "À propos"
            </button>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {chatMessages.map((msg, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: msg.from === "user" ? "flex-end" : "flex-start" }}>
                <div
                  style={{
                    maxWidth: "85%", padding: "12px", borderRadius: "12px", fontSize: "13px", lineHeight: 1.5, whiteSpace: "pre-wrap",
                    background: msg.from === "user" ? "#1D9E75" : "#f1f3f5",
                    color: msg.from === "user" ? "#fff" : "#333",
                    borderBottomRightRadius: msg.from === "user" ? "4px" : "12px",
                    borderBottomLeftRadius: msg.from === "bot" ? "4px" : "12px",
                  }}
                >
                  {msg.text.split(/(\*\*.*?\*\*)/g).map((part, index) => {
                    if (part.startsWith("**") && part.endsWith("**")) {
                      return <strong key={index}>{part.slice(2, -2)}</strong>;
                    }
                    // In case there are stray single asterisks, we can remove them too to be safe, 
                    // but keeping it simple to just handle the ** pattern as done in App.jsx
                    return <span key={index}>{part}</span>;
                  })}
                </div>
                {msg.from === "bot" && i > 0 && msg.text.length > 50 && (
                  <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
                    <button
                      onClick={() => applyBotResponseToField("motivationLetter", msg.text)}
                      style={{ background: "none", border: "none", color: "#1D9E75", fontSize: "11px", cursor: "pointer", fontWeight: 600 }}
                    >
                      Copier vers Lettre
                    </button>
                    <button
                      onClick={() => applyBotResponseToField("about", msg.text)}
                      style={{ background: "none", border: "none", color: "#1D9E75", fontSize: "11px", cursor: "pointer", fontWeight: 600 }}
                    >
                      Copier vers À Propos
                    </button>
                  </div>
                )}
              </div>
            ))}
            {isChatLoading && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div style={{ background: "#f1f3f5", padding: "12px", borderRadius: "12px", fontSize: "13px" }}>Écriture en cours...</div>
              </div>
            )}
            <div ref={chatMessagesEndRef} />
          </div>

          <div style={{ padding: "12px", borderTop: "1px solid #e0e0e0", display: "flex", gap: "8px" }}>
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendChatMessage()}
              placeholder="Que voulez-vous améliorer ?"
              style={{ flex: 1, padding: "10px 14px", borderRadius: "20px", border: "1px solid #ddd", fontSize: "13px", outline: "none" }}
            />
            <button
              onClick={() => sendChatMessage()}
              disabled={isChatLoading}
              style={{ background: "#1D9E75", color: "#fff", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

