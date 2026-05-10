import { useState, useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import logoEmsi from "./assets/logo_emsi.jpg";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Offres from "./pages/Offres";
import DetailOffre from "./pages/DetailOffre";
import CreerOffre from "./pages/CreerOffre";
import MesCandidatures from "./pages/MesCandidatures";
import MesOffres from "./pages/MesOffres";
import InfosMarche from "./pages/InfosMarche";
import ModifierOffre from "./pages/ModifierOffre";
import Dashboard from "./pages/admin/Dashboard";
import Profil from "./pages/Profil";
import Orientation from "./pages/Orientation";
import AutoEvaluation from "./pages/AutoEvaluation";
import Mentorat from "./pages/Mentorat";
import ResumeBuilder from "./pages/ResumeBuilder";
import axiosClient from "./api/axiosClient";
import "./App.css";
import APropos from "./pages/APropos";
import "./emsi-platform.css";

const activeStyle = {
  border: "1.5px solid #1a6b3c",
  borderRadius: "20px",
  color: "#1a6b3c",
  background: "#e8f5ee",
  padding: "8px 16px",
  fontWeight: 600,
};

function Footer() {
  return (
    <footer
      style={{
        background: "#1a6b3c",
        color: "#fff",
        padding: "60px 6vw 30px",
        marginTop: "60px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.5fr 1fr 1fr",
          gap: "40px",
          marginBottom: "48px",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "12px",
            }}
          >
            <img
              src={logoEmsi}
              alt="EMSI"
              style={{ height: "48px", width: "auto", borderRadius: "4px" }}
            />
            <div>
              <div
                style={{ fontWeight: 700, fontSize: "13px", lineHeight: 1.3 }}
              >
                ECOLE MAROCAINE DES
                <br />
                SCIENCES DE L'INGENIEUR
              </div>
              <div style={{ fontSize: "10px", opacity: 0.7 }}>
                Membre de Honoris United Universities
              </div>
            </div>
          </div>
          <div
            style={{
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "16px",
              marginBottom: "12px",
            }}
          >
            Ecole Reconnue par l'Etat
          </div>
          <p
            style={{
              fontSize: "13px",
              opacity: 0.8,
              lineHeight: 1.7,
              marginBottom: "20px",
            }}
          >
            L'École Marocaine des Sciences de l'Ingénieur, créée il y a plus de
            39 ans, est la plus grande école d'ingénieurs privée au Maroc.
          </p>
          <a
            href="https://www.emsi.ma"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              border: "1.5px solid #fff",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "4px",
              fontSize: "13px",
              fontWeight: 600,
              textDecoration: "none",
              marginBottom: "24px",
            }}
          >
            Télécharger la brochure
          </a>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <a
              href="https://facebook.com/emsi.maroc"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#fff" }}
            >
              <svg
                width="22"
                height="22"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/emsi.maroc"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#fff" }}
            >
              <svg
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
            <a
              href="https://linkedin.com/school/emsi-maroc"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#fff" }}
            >
              <svg
                width="22"
                height="22"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@emsimaroc"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#fff" }}
            >
              <svg
                width="22"
                height="22"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                <polygon
                  points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
                  fill="white"
                />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4
            style={{ fontWeight: 700, fontSize: "15px", marginBottom: "16px" }}
          >
            EMSI
          </h4>
          {["Présentation", "Réseau Honoris", "Nos Actualités", "Campus"].map(
            (item) => (
              <div
                key={item}
                style={{
                  fontSize: "13px",
                  opacity: 0.8,
                  marginBottom: "10px",
                  cursor: "pointer",
                }}
              >
                {item}
              </div>
            ),
          )}
        </div>

        <div>
          <h4
            style={{ fontWeight: 700, fontSize: "15px", marginBottom: "16px" }}
          >
            Employabilité
          </h4>
          {[
            "Recruteurs",
            "Centre de carrière",
            "21st century skills",
            "Alumnis",
          ].map((item) => (
            <div
              key={item}
              style={{
                fontSize: "13px",
                opacity: 0.8,
                marginBottom: "10px",
                cursor: "pointer",
              }}
            >
              {item}
            </div>
          ))}
        </div>

        <div>
          <h4
            style={{ fontWeight: 700, fontSize: "15px", marginBottom: "16px" }}
          >
            Formations
          </h4>
          {[
            "Ingénierie Informatique et Réseaux",
            "Génie Electrique et Systèmes Intelligents",
            "Ingénierie Automatisme et Informatique Industrielle",
            "Génie Civil, Bâtiments et Travaux Publics (BTP)",
            "Génie Industriel",
            "Génie Financier",
          ].map((item) => (
            <div
              key={item}
              style={{
                fontSize: "13px",
                opacity: 0.8,
                marginBottom: "10px",
                cursor: "pointer",
              }}
            >
              {item}
            </div>
          ))}
        </div>

        <div>
          <h4
            style={{ fontWeight: 700, fontSize: "15px", marginBottom: "16px" }}
          >
            Recherche
          </h4>
          {[
            "Stratégie",
            "Partenaires de recherche",
            "Prix et distinctions",
          ].map((item) => (
            <div
              key={item}
              style={{
                fontSize: "13px",
                opacity: 0.8,
                marginBottom: "10px",
                cursor: "pointer",
              }}
            >
              {item}
            </div>
          ))}
        </div>

        <div>
          <h4
            style={{ fontWeight: 700, fontSize: "15px", marginBottom: "16px" }}
          >
            Vie estudiantine
          </h4>
          {["Présentation", "Clubs et BDE"].map((item) => (
            <div
              key={item}
              style={{
                fontSize: "13px",
                opacity: 0.8,
                marginBottom: "10px",
                cursor: "pointer",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.2)",
          paddingTop: "20px",
          textAlign: "center",
          fontSize: "12px",
          opacity: 0.6,
        }}
      >
        © {new Date().getFullYear()} EMSI Platform — Tous droits réservés
      </div>
    </footer>
  );
}

function Chatbot() {
  const { user } = useAuth();
  const [offres, setOffres] = useState([]);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Bonjour ! Je suis l'assistant EMSI Platform. Je peux vous aider à trouver des stages, emplois ou informations sur les entreprises partenaires.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [isInterviewMode, setIsInterviewMode] = useState(false);
  const [interviewStep, setInterviewStep] = useState(0);
  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const fetchOffres = async () => {
      try {
        const res = await axiosClient.get("/offres");
        setOffres(Array.isArray(res.data) ? res.data : res.data.data || []);
      } catch (e) {
        console.error("Failed to fetch offres for chatbot context:", e);
      }
    };
    fetchOffres();
  }, []);

  const envoyer = async (directMsg = null) => {
    const userMsg = directMsg || input.trim();
    if (!userMsg) return;
    if (!directMsg) setInput("");
    setMessages((prev) => [...prev, { from: "user", text: userMsg }]);
    setLoading(true);
    
    let fullPrompt = userMsg;
    if (isInterviewMode) {
      fullPrompt = `[MODE ENTRETIEN step=${interviewStep}]\nCandidat : ${userMsg}\n[/MODE ENTRETIEN]`;
    } else if (user && user.role === "etudiant") {
      const uSkills = user?.etudiant?.competences || "Non spécifiées";
      const uFiliere = user?.etudiant?.filiere || "Non spécifiée";
      const uVille = user?.etudiant?.ville || "Maroc";
      fullPrompt = `[CONTEXTE CACHÉ] Étudiant en ${uFiliere} à ${uVille}. Compétences: ${uSkills}. [/CONTEXTE CACHÉ] ${userMsg}`;
    }

    try {
      const response = await axiosClient.post("/chatbot", { message: fullPrompt });
      const data = response.data;
      const replyText = data.reply ? data.reply.replace(/\*\*/g, "") : "Pas de réponse.";
      setMessages((prev) => [...prev, { from: "bot", text: replyText }]);

      if (isInterviewMode) {
        setInterviewStep(prev => prev + 1);
        if (synthRef.current) {
          // 💡 Astuce : On attache l'utterance à window pour éviter le bug du Garbage Collector
          window.currentUtterance = new SpeechSynthesisUtterance(replyText);
          window.currentUtterance.lang = "fr-FR";
          window.currentUtterance.rate = 1.05;

          const triggerMic = () => {
            console.log("Déclenchement du micro...");
            window.speechSynthesis.cancel();
            startRecognition();
          };

          window.currentUtterance.onend = triggerMic;

          // 🛡️ Sécurité : Si après la durée estimée de la phrase + 2s le micro n'est pas ON, on force.
          const estimatedDuration = (replyText.length / 15) * 1000 + 2000;
          setTimeout(() => {
            if (!listening && isInterviewMode) {
              console.log("Sécurité : Forçage du micro après délai.");
              triggerMic();
            }
          }, estimatedDuration);

          synthRef.current.speak(window.currentUtterance);
        }
      }
    } catch (error) {
      console.error("Erreur Chatbot:", error);
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Désolé, une erreur est survenue lors de la communication avec l'IA." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const startRecognition = () => {
    // 🛑 Étape 1 : On libère la voix pour ne pas bloquer le micro
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("La reconnaissance vocale n'est pas supportée sur ce navigateur.");
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = "fr-FR";
    recognition.interimResults = true; // Pour voir le texte s'écrire en direct
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
      console.log("Micro activé...");
    };

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(result => result[0])
        .map(result => result.transcript)
        .join("");

      setInput(transcript); // On remplit le champ au fur et à mesure

      if (event.results[0].isFinal) {
        if (isInterviewMode) {
          envoyer(transcript);
        }
        setListening(false);
      }
    };

    recognition.onerror = (event) => {
      console.error("Erreur Micro:", event.error);
      setListening(false);
      if (event.error === 'not-allowed') {
        alert("Accès au micro refusé. Vérifiez les paramètres de votre navigateur.");
      }
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopRecognition = () => {
    recognitionRef.current && recognitionRef.current.stop();
    setListening(false);
  };

  const toggleInterviewMode = () => {
    setIsInterviewMode(!isInterviewMode);
    if (!isInterviewMode) {
      setInterviewStep(0);
      const welcome = "Bonjour, je suis votre recruteur IA. Commençons l'entretien. Parlez-moi un peu de vous.";
      setMessages([{ from: "bot", text: welcome }]);
      if (synthRef.current) {
        const utterance = new SpeechSynthesisUtterance(welcome);
        utterance.lang = "fr-FR";
        utterance.onend = () => {
          setTimeout(() => startRecognition(), 500);
        };
        synthRef.current.speak(utterance);
      }
    } else {
      if (synthRef.current) synthRef.current.cancel();
      setMessages([{ from: "bot", text: "Mode assistant normal activé. Comment puis-je vous aider ?" }]);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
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
        }}
      >
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "24px",
            width: "340px",
            height: "460px",
            background: "#fff",
            borderRadius: "16px",
            boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
            zIndex: 9998,
            display: "flex",
            flexDirection: "column",
            border: "1.5px solid #eaf0eb",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: isInterviewMode ? "#A32D2D" : "#1D9E75",
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                }}
              >
                {isInterviewMode ? "🎙️" : "🎓"}
              </div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "14px" }}>
                  {isInterviewMode ? "Recruteur IA" : "Assistant EMSI"}
                </div>
                <div style={{ color: isInterviewMode ? "#ffcccc" : "#a8e6c0", fontSize: "11px" }}>En ligne</div>
              </div>
            </div>
            <button 
              onClick={toggleInterviewMode} 
              style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", padding: "6px 10px", borderRadius: "8px", fontSize: "11px", cursor: "pointer", fontWeight: 600 }}>
              {isInterviewMode ? "Arrêter" : "Mode Entretien"}
            </button>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.from === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: msg.from === "user" ? "flex-end" : "flex-start", maxWidth: "80%" }}>
                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: "12px",
                      fontSize: "13px",
                      lineHeight: 1.6,
                      whiteSpace: "pre-line",
                      background: msg.from === "user" ? "#1D9E75" : "#f5f5f5",
                      color: msg.from === "user" ? "#fff" : "#333",
                      borderBottomRightRadius: msg.from === "user" ? "4px" : "12px",
                      borderBottomLeftRadius: msg.from === "bot" ? "4px" : "12px",
                    }}
                  >
                    {msg.text.split(/(\[ACTION:.*?\|.*?\])/g).map((part, index) => {
                      if (part.startsWith("[ACTION:") && part.endsWith("]")) {
                        const [label, command] = part.slice(8, -1).split("|");
                        return (
                          <button
                            key={index}
                            onClick={() => {
                              if (command.startsWith("/")) {
                                setOpen(false);
                                navigate(command);
                              } else {
                                envoyer(command);
                              }
                            }}
                            style={{
                              display: "block",
                              marginTop: "8px",
                              padding: "6px 12px",
                              background: "#fff",
                              color: "#1D9E75",
                              border: "1px solid #1D9E75",
                              borderRadius: "100px",
                              fontSize: "12px",
                              cursor: "pointer",
                              fontWeight: 600,
                              textAlign: "left"
                            }}
                          >
                            👉 {label}
                          </button>
                        );
                      }
                      
                      // Rendu Markdown simplifié (Gras)
                      return part.split(/(\*\*.*?\*\*)/g).map((subPart, subIndex) => {
                        if (subPart.startsWith("**") && subPart.endsWith("**")) {
                          return <strong key={subIndex}>{subPart.slice(2, -2)}</strong>;
                        }
                        return <span key={subIndex}>{subPart}</span>;
                      });
                    })}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div
                  style={{
                    background: "#f5f5f5",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    fontSize: "20px",
                  }}
                >
                  ···
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div
            style={{
              padding: "12px 16px",
              borderTop: "1px solid #eaf0eb",
              display: "flex",
              gap: "8px",
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && envoyer()}
              placeholder="Posez votre question..."
              style={{
                flex: 1,
                padding: "8px 12px",
                borderRadius: "20px",
                border: "1.5px solid #eaf0eb",
                fontSize: "13px",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
            <button
              onClick={envoyer}
              disabled={loading}
              style={{
                background: "#1D9E75",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: "36px",
                height: "36px",
                cursor: "pointer",
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ➤
            </button>
            <button
              onClick={listening ? stopRecognition : startRecognition}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: listening ? "#ff4d4d" : "#e0e0e0",
                color: listening ? "#fff" : "#333",
                border: "none",
                cursor: "pointer",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                animation: listening ? "pulse-red 1.5s infinite" : "none",
              }}
              title={
                listening ? "Arrêter la dictée" : "Activer la dictée vocale"
              }
            >
              {listening ? "■" : "🎤"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function NotifBell() {
  const { user } = useAuth();
  const [notifs, setNotifs] = useState([]);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Simulation d'une offre publiée
  useEffect(() => {
    if (!user) return;
    // Exemple d'offre qui matche la filière ou une compétence
    const offre = {
      titre: "Nouvelle offre : Stage Développeur React",
      filiere: "Informatique",
      skills: ["React", "JavaScript", "API"],
      message:
        "Une nouvelle offre correspond à votre profil : Stage Développeur React (Informatique, React, JavaScript)",
      created_at: new Date().toISOString(),
      id: "smartmatch-" + Date.now(),
      lu: false,
    };
    // Si le profil matche (filière ou compétence)
    const matchFiliere =
      user.filiere &&
      offre.filiere &&
      user.filiere.toLowerCase().includes(offre.filiere.toLowerCase());
    const matchSkill =
      user.skills &&
      offre.skills &&
      offre.skills.some((skill) =>
        user.skills.toLowerCase().includes(skill.toLowerCase()),
      );
    if (
      (matchFiliere || matchSkill) &&
      !notifs.some((n) => n.id === offre.id)
    ) {
      setNotifs((prev) => [offre, ...prev]);
    }
    // eslint-disable-next-line
  }, [user]);

  const fetchNotifs = async () => {
    try {
      const axiosClient = (await import("./api/axiosClient")).default;
      const res = await axiosClient.get("/notifications");
      setNotifs(Array.isArray(res.data) ? res.data : []);
    } catch {}
  };

  useEffect(() => {
    fetchNotifs();
    const interval = setInterval(fetchNotifs, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const nonLues = notifs.filter((n) => !n.lu).length;

  const marquerLu = async (id) => {
    try {
      const axiosClient = (await import("./api/axiosClient")).default;
      await axiosClient.patch("/notifications/" + id + "/lire");
      setNotifs((prev) =>
        prev.map((n) => (n.id === id ? { ...n, lu: true } : n)),
      );
    } catch {}
  };

  const marquerToutLu = async () => {
    try {
      const axiosClient = (await import("./api/axiosClient")).default;
      await axiosClient.patch("/notifications/lire-tout");
      setNotifs((prev) => prev.map((n) => ({ ...n, lu: true })));
    } catch {}
  };

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          position: "relative",
          fontSize: "20px",
          padding: "4px 8px",
        }}
      >
        🔔
        {nonLues > 0 && (
          <span
            style={{
              position: "absolute",
              top: "0",
              right: "0",
              background: "#A32D2D",
              color: "#fff",
              borderRadius: "50%",
              fontSize: "10px",
              width: "16px",
              height: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
            }}
          >
            {nonLues}
          </span>
        )}
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "42px",
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            width: "320px",
            zIndex: 9999,
            border: "1px solid #eaf0eb",
          }}
        >
          <div
            style={{
              padding: "14px 16px",
              borderBottom: "1px solid #eaf0eb",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontWeight: 700, fontSize: "14px" }}>
              Notifications
            </span>
            {nonLues > 0 && (
              <button
                onClick={marquerToutLu}
                style={{
                  fontSize: "11px",
                  color: "#1a6b3c",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Tout marquer lu
              </button>
            )}
          </div>
          <div style={{ maxHeight: "360px", overflowY: "auto" }}>
            {notifs.length === 0 && (
              <div
                style={{
                  padding: "24px",
                  textAlign: "center",
                  color: "#aaa",
                  fontSize: "13px",
                }}
              >
                Aucune notification
              </div>
            )}
            {notifs.map((n) => (
              <div
                key={n.id}
                onClick={() => marquerLu(n.id)}
                style={{
                  padding: "12px 16px",
                  borderBottom: "1px solid #f0f0f0",
                  background: n.lu ? "#fff" : "#f0faf5",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
              >
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: "13px",
                    marginBottom: "4px",
                  }}
                >
                  {n.titre}
                </div>
                <div
                  style={{ fontSize: "12px", color: "#666", lineHeight: 1.5 }}
                >
                  {n.message}
                </div>
                <div
                  style={{ fontSize: "11px", color: "#aaa", marginTop: "4px" }}
                >
                  {new Date(n.created_at).toLocaleDateString("fr-FR")}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Navbar() {
  const { token, user, logout, isRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const axiosClient = (await import("./api/axiosClient")).default;
      await axiosClient.post("/deconnexion");
    } catch {}
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/offres" className="nav-brand">
        <img
          src={logoEmsi}
          alt="EMSI"
          style={{ height: "36px", width: "auto" }}
        />
        EMSI Platform
      </Link>
      <div className="nav-links">
        <NavLink
          to="/a-propos"
          className="nav-link"
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          À propos
        </NavLink>
        <NavLink
          to="/infos-marche"
          className="nav-link"
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Marché
        </NavLink>
        <NavLink
          to="/offres"
          className="nav-link"
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Offres
        </NavLink>

        {token && isRole("admin") && (
          <NavLink
            to="/admin"
            className="nav-link"
            style={({ isActive }) =>
              isActive
                ? { ...activeStyle, color: "#A32D2D", borderColor: "#A32D2D" }
                : { color: "#A32D2D", fontWeight: 600 }
            }
          >
            Admin
          </NavLink>
        )}

        {token && isRole("etudiant") && (
          <>
            <NavLink
              to="/orientation"
              className="nav-link"
              style={({ isActive }) => (isActive ? activeStyle : {})}
            >
              Orientation
            </NavLink>
            <NavLink
              to="/mentorat"
              className="nav-link"
              style={({ isActive }) => (isActive ? activeStyle : {})}
            >
              Mentorat
            </NavLink>
            <NavLink
              to="/cv-builder"
              className="nav-link"
              style={({ isActive }) => (isActive ? activeStyle : {})}
            >
              CV
            </NavLink>
            <NavLink
              to="/auto-evaluation"
              className="nav-link"
              style={({ isActive }) => (isActive ? activeStyle : {})}
            >
              Quiz
            </NavLink>
            <NavLink
              to="/mes-candidatures"
              className="nav-link"
              style={({ isActive }) => (isActive ? activeStyle : {})}
            >
              Candidatures
            </NavLink>
            <NavLink
              to="/profil"
              className="nav-link"
              style={({ isActive }) => (isActive ? activeStyle : {})}
            >
              Profil
            </NavLink>
          </>
        )}

        {token && isRole("entreprise") && (
          <>
            <NavLink
              to="/mes-offres"
              className="nav-link"
              style={({ isActive }) => (isActive ? activeStyle : {})}
            >
              Mes offres
            </NavLink>
            <Link to="/creer" className="nav-btn-primary">
              + Publier
            </Link>
          </>
        )}
      </div>

      {token ? (
        <div className="nav-user">
          {isRole("etudiant") && <NotifBell />}
          <span style={{ fontSize: "13px", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
            {user?.name}
          </span>
          <button className="nav-btn-ghost" onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      ) : (
        <div className="nav-user">
          <Link to="/login" className="nav-link">
            Connexion
          </Link>
          <Link to="/register" className="nav-btn-primary">
            S'inscrire
          </Link>
        </div>
      )}
    </nav>
  );
}

function PrivateRoute({ children, role }) {
  const { token, isRole } = useAuth();
  if (!token) return <Navigate to="/login" />;
  if (role && !isRole(role)) return <Navigate to="/offres" />;
  return children;
}

import { useLocation } from "react-router-dom";

function GlobalChatbot() {
  const location = useLocation();
  if (location.pathname === "/cv-builder") return null;
  return <Chatbot />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/offres" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/offres" element={<Offres />} />
          <Route path="/offres/:id" element={<DetailOffre />} />
          <Route path="/infos-marche" element={<InfosMarche />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route
            path="/orientation"
            element={
              <PrivateRoute role="etudiant">
                <Orientation />
              </PrivateRoute>
            }
          />
          <Route
            path="/mentorat"
            element={
              <PrivateRoute role="etudiant">
                <Mentorat />
              </PrivateRoute>
            }
          />
          <Route
            path="/cv-builder"
            element={
              <PrivateRoute role="etudiant">
                <ResumeBuilder />
              </PrivateRoute>
            }
          />
          <Route
            path="/auto-evaluation"
            element={
              <PrivateRoute role="etudiant">
                <AutoEvaluation />
              </PrivateRoute>
            }
          />
          <Route
            path="/creer"
            element={
              <PrivateRoute role="entreprise">
                <CreerOffre />
              </PrivateRoute>
            }
          />
          <Route
            path="/mes-candidatures"
            element={
              <PrivateRoute role="etudiant">
                <MesCandidatures />
              </PrivateRoute>
            }
          />
          <Route
            path="/profil"
            element={
              <PrivateRoute role="etudiant">
                <Profil />
              </PrivateRoute>
            }
          />
          <Route
            path="/mes-offres"
            element={
              <PrivateRoute role="entreprise">
                <MesOffres />
              </PrivateRoute>
            }
          />
          <Route
            path="/offres/:id/modifier"
            element={
              <PrivateRoute role="entreprise">
                <ModifierOffre />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <PrivateRoute role="admin">
                <Dashboard />
              </PrivateRoute>
            }
          />
        </Routes>
        <GlobalChatbot />
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
