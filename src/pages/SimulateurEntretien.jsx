import { useState, useRef, useEffect } from "react";

export default function SimulateurEntretien() {
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [feedback, setFeedback] = useState("");

  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    if ("webkitSpeechRecognition" in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "fr-FR";

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        handleUserResponse(transcript);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const speak = (text) => {
    if (!synthRef.current) return;
    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fr-FR";
    utterance.rate = 1.0;
    utterance.pitch = 1.1; // Slightly higher pitch for a dynamic voice
    utterance.onend = () => {
      setIsSpeaking(false);
      // Auto-start listening after bot finishes speaking
      if (isActive && recognitionRef.current) {
         try {
           recognitionRef.current.start();
         } catch(e) {}
      }
    };
    synthRef.current.speak(utterance);
  };

  const startInterview = () => {
    setIsActive(true);
    const welcomeText = "Bonjour, je suis votre recruteur IA. Bienvenue à votre simulation d'entretien. Pour commencer, parlez-moi un peu de vous et de votre parcours à l'EMSI.";
    setMessages([{ sender: "bot", text: welcomeText }]);
    speak(welcomeText);
  };

  const stopInterview = () => {
    setIsActive(false);
    if (synthRef.current) synthRef.current.cancel();
    if (recognitionRef.current) recognitionRef.current.stop();
    setIsSpeaking(false);
    setIsListening(false);
    setMessages([]);
    setFeedback("");
  };

  const handleUserResponse = async (text) => {
    setMessages(prev => [...prev, { sender: "user", text }]);
    
    // Basic analysis for feedback
    let currentFeedback = "";
    const words = text.toLowerCase().split(" ");
    
    // Check keywords (example analysis)
    const keywords = ["projet", "stage", "développement", "ingénierie", "équipe", "solution", "technique", "emsi", "passion"];
    const foundKeywords = words.filter(w => keywords.includes(w)).length;

    if (words.length < 15) {
       currentFeedback = "💡 Conseil: Votre réponse est un peu courte. N'hésitez pas à développer avec des exemples concrets.";
    } else if (foundKeywords > 0) {
       currentFeedback = "✅ Excellent ! Vous utilisez de bons mots-clés techniques et professionnels. Pensez à illustrer vos propos.";
    } else {
       currentFeedback = "👍 Bon rythme ! N'oubliez pas de mentionner vos projets académiques et vos compétences.";
    }
    setFeedback(currentFeedback);

    try {
      const prompt = `Tu es un recruteur professionnel RH faisant passer un entretien d'embauche à un étudiant ingénieur de l'EMSI (Ecole Marocaine des Sciences de l'Ingénieur).
      Le candidat vient de dire : "${text}".
      Réponds brièvement avec une remarque professionnelle, puis pose UNE SEULE question pertinente pour la suite de l'entretien. Ne fais pas de formatage en gras (**).`;
      
      const response = await fetch("http://127.0.0.1:8000/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await response.json();
      const replyText = data.reply.replace(/\*\*/g, ""); // Clean up formatting for Text-To-Speech
      
      setMessages(prev => [...prev, { sender: "bot", text: replyText }]);
      speak(replyText);
    } catch {
      const errorMsg = "Désolé, je n'ai pas bien compris. Pouvez-vous répéter ?";
      setMessages(prev => [...prev, { sender: "bot", text: errorMsg }]);
      speak(errorMsg);
    }
  };

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      if (synthRef.current) synthRef.current.cancel(); // Stop bot if talking
      setIsSpeaking(false);
      try {
        recognitionRef.current?.start();
      } catch(e) {}
    }
  };

  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Simulateur d'Entretien Vocal</h1>
          <p className="page-sub">Préparez-vous à vos entretiens avec notre recruteur IA 100% interactif à la voix</p>
        </div>
      </div>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 20px" }}>
        
        {!isActive ? (
          <div style={{ background: "#fff", padding: "80px 40px", borderRadius: "16px", textAlign: "center", border: "1px solid #eaf0eb" }}>
            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "100px", height: "100px", borderRadius: "50%", background: "#E1F5EE", color: "#1D9E75", fontSize: "40px", marginBottom: "24px" }}>
              <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/></svg>
            </div>
            <h2 style={{ fontSize: "28px", color: "#111", marginBottom: "16px", fontWeight: 800 }}>Vainquez le stress de l'entretien</h2>
            <p style={{ color: "#555", fontSize: "16px", lineHeight: 1.6, marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" }}>
              L'IA jouera le rôle d'un recruteur. Elle vous posera des questions à haute voix, et vous devrez lui répondre en parlant dans votre microphone. Un excellent moyen de s'entraîner avant le jour J !
            </p>
            <button 
              onClick={startInterview}
              style={{ background: "#1a6b3c", color: "#fff", border: "none", padding: "16px 48px", borderRadius: "100px", fontSize: "16px", fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
              onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              Démarrer l'immersion
            </button>
            {(!("webkitSpeechRecognition" in window)) && (
              <p style={{ color: "#c62828", marginTop: "20px", fontSize: "14px", fontWeight: 600 }}>
                ⚠️ Votre navigateur ne supporte pas la reconnaissance vocale. Veuillez utiliser Google Chrome.
              </p>
            )}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "24px" }}>
            
            {/* Zone de chat */}
            <div style={{ background: "#fff", borderRadius: "16px", border: "1px solid #eaf0eb", overflow: "hidden", display: "flex", flexDirection: "column", height: "650px" }}>
              <div style={{ padding: "20px 24px", background: "#fdfdfd", borderBottom: "1px solid #eaf0eb", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                   <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: isSpeaking ? "#1D9E75" : "#ccc", animation: isSpeaking ? "pulse 1.5s infinite" : "none" }} />
                   <span style={{ fontWeight: 800, color: "#111", fontSize: "16px" }}>Recruteur IA</span>
                </div>
                <button onClick={stopInterview} style={{ background: "#FEF0F0", color: "#A32D2D", border: "none", padding: "8px 16px", borderRadius: "100px", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>
                  Arrêter l'entretien
                </button>
              </div>

              <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {messages.map((msg, idx) => (
                  <div key={idx} style={{ alignSelf: msg.sender === "user" ? "flex-end" : "flex-start", maxWidth: "85%" }}>
                    <div style={{ fontSize: "12px", color: "#888", marginBottom: "6px", textAlign: msg.sender === "user" ? "right" : "left", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {msg.sender === "user" ? "Vous" : "Recruteur"}
                    </div>
                    <div style={{ 
                      background: msg.sender === "user" ? "#1a6b3c" : "#f5f7f6", 
                      color: msg.sender === "user" ? "#fff" : "#333",
                      padding: "16px 20px", 
                      borderRadius: "16px",
                      borderBottomRightRadius: msg.sender === "user" ? "4px" : "16px",
                      borderBottomLeftRadius: msg.sender === "bot" ? "4px" : "16px",
                      fontSize: "15px",
                      lineHeight: 1.6
                    }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Contrôles vocaux */}
              <div style={{ padding: "32px 24px", borderTop: "1px solid #eaf0eb", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <button 
                  onClick={toggleListen}
                  style={{ 
                    width: "72px", height: "72px", borderRadius: "50%", 
                    background: isListening ? "#A32D2D" : (isSpeaking ? "#e0e0e0" : "#1a6b3c"),
                    color: isSpeaking ? "#888" : "#fff", border: "none", fontSize: "28px", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: isListening ? "0 0 0 8px rgba(163, 45, 45, 0.15)" : "0 4px 12px rgba(26, 107, 60, 0.2)",
                    transition: "all 0.3s ease"
                  }}
                  title={isSpeaking ? "Interrompre et parler" : "Cliquez pour parler"}
                >
                  <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/></svg>
                </button>
                <div style={{ marginTop: "16px", fontSize: "14px", fontWeight: 600, color: isListening ? "#A32D2D" : "#666" }}>
                  {isListening ? "Écoute en cours..." : (isSpeaking ? "Le recruteur parle..." : "Appuyez pour répondre")}
                </div>
              </div>
            </div>

            {/* Statistiques et Feedback Sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
               <div style={{ background: "#fff", padding: "24px", borderRadius: "16px", border: "1px solid #eaf0eb" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#111", marginBottom: "20px" }}>Analyse en direct</h3>
                  
                  <div style={{ marginBottom: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "8px", color: "#444" }}>
                      <span style={{ fontWeight: 600 }}>Taux de réponse</span>
                      <span style={{ fontWeight: 700, color: "#1a6b3c" }}>Dynamique</span>
                    </div>
                    <div style={{ height: "8px", background: "#E1F5EE", borderRadius: "100px", overflow: "hidden" }}>
                      <div style={{ width: "80%", height: "100%", background: "#1D9E75", transition: "width 1s" }} />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "8px", color: "#444" }}>
                      <span style={{ fontWeight: 600 }}>Débit de parole</span>
                      <span style={{ fontWeight: 700, color: "#8B6914" }}>Naturel</span>
                    </div>
                    <div style={{ height: "8px", background: "#FFF8E1", borderRadius: "100px", overflow: "hidden" }}>
                      <div style={{ width: "65%", height: "100%", background: "#F59E0B", transition: "width 1s" }} />
                    </div>
                  </div>
               </div>

               <div style={{ background: "#fff", padding: "24px", borderRadius: "16px", border: "1px solid #eaf0eb", flex: 1 }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#111", marginBottom: "20px" }}>Feedback du coach</h3>
                  <div style={{ 
                    fontSize: "14px", color: "#333", lineHeight: 1.7, 
                    background: "#fdfdfd", padding: "16px", borderRadius: "12px", 
                    borderLeft: "4px solid #1D9E75", border: "1px solid #eaf0eb", borderLeftWidth: "4px" 
                  }}>
                    {feedback || "Votre coach analysera vos mots-clés et la structure de vos réponses."}
                  </div>
                  
                  <div style={{ marginTop: "24px" }}>
                    <h4 style={{ fontSize: "13px", fontWeight: 700, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>Astuce du jour</h4>
                    <p style={{ fontSize: "13px", color: "#555", lineHeight: 1.6, background: "#f5f7f6", padding: "12px", borderRadius: "8px" }}>
                      Prenez une grande respiration avant de répondre. Utilisez la méthode <strong>STAR</strong> (Situation, Tâche, Action, Résultat) pour structurer vos expériences.
                    </p>
                  </div>
               </div>
            </div>

          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(29, 158, 117, 0.4); }
          70% { box-shadow: 0 0 0 8px rgba(29, 158, 117, 0); }
          100% { box-shadow: 0 0 0 0 rgba(29, 158, 117, 0); }
        }
      `}</style>
    </div>
  );
}
