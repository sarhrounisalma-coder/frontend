import { useState, useRef } from "react";
import "./Offres.css";

const QUESTIONS = [
  "Présentez-vous en quelques phrases.",
  "Pourquoi souhaitez-vous rejoindre notre entreprise ?",
  "Citez une de vos qualités et un défaut.",
  "Comment gérez-vous le stress en situation professionnelle ?",
  "Où vous voyez-vous dans 3 ans ?",
];

export default function EntretienVocal() {
  const [step, setStep] = useState("intro"); // intro, question, result
  const [current, setCurrent] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [allAnswers, setAllAnswers] = useState([]);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const startRecognition = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("La reconnaissance vocale n'est pas supportée sur ce navigateur.");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "fr-FR";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setTranscript("");
    setListening(true);
    recognition.start();
  };

  const stopRecognition = () => {
    recognitionRef.current && recognitionRef.current.stop();
    setListening(false);
  };

  const nextQuestion = () => {
    setAllAnswers([...allAnswers, transcript]);
    setTranscript("");
    if (current < QUESTIONS.length - 1) {
      setCurrent(current + 1);
      setStep("question");
    } else {
      setStep("result");
    }
  };

  const restart = () => {
    setStep("intro");
    setCurrent(0);
    setTranscript("");
    setAllAnswers([]);
    setListening(false);
  };

  // Analyse simple : débit (mots), mots-clés ("motivation", "équipe", etc)
  const analyse = allAnswers.map((answer, idx) => {
    const wordCount = answer.split(/\s+/).filter(Boolean).length;
    const keywords = [
      "motivation",
      "équipe",
      "projet",
      "expérience",
      "compétence",
      "objectif",
    ];
    const found = keywords.filter((k) => answer.toLowerCase().includes(k));
    return { question: QUESTIONS[idx], wordCount, found };
  });

  return (
    <main className="page-container">
      <section
        style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px" }}
      >
        <h1 style={{ marginBottom: 16, color: "#1a6b3c", fontWeight: 700 }}>
          🎤 Simulateur d'Entretien Vocal
        </h1>
        {step === "intro" && (
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 16, marginBottom: 32 }}>
              Entraînez-vous à répondre à des questions d'entretien à l'oral.
              Cliquez sur "Commencer" et répondez à voix haute, votre réponse
              sera transcrite automatiquement.
            </p>
            <button
              onClick={() => setStep("question")}
              style={{
                background: "#1a6b3c",
                color: "#fff",
                border: "none",
                padding: "14px 32px",
                borderRadius: 8,
                cursor: "pointer",
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Commencer
            </button>
          </div>
        )}
        {step === "question" && (
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 16 }}>
              {QUESTIONS[current]}
            </h2>
            <div style={{ marginBottom: 24 }}>
              <button
                onClick={listening ? stopRecognition : startRecognition}
                style={{
                  background: listening ? "#dc2626" : "#1a6b3c",
                  color: "#fff",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                {listening ? "Arrêter" : "Démarrer"} la reconnaissance vocale
              </button>
            </div>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              rows={4}
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 8,
                border: "1.5px solid #e0e0e0",
                fontSize: 15,
                marginBottom: 16,
              }}
              placeholder="Votre réponse vocale s'affichera ici..."
            />
            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={nextQuestion}
                disabled={!transcript}
                style={{
                  background: "#1a6b3c",
                  color: "#fff",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: 6,
                  cursor: transcript ? "pointer" : "not-allowed",
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                {current < QUESTIONS.length - 1
                  ? "Question suivante"
                  : "Voir le bilan"}
              </button>
              <button
                onClick={restart}
                style={{
                  background: "#f0f0f0",
                  color: "#333",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                Recommencer
              </button>
            </div>
          </div>
        )}
        {step === "result" && (
          <div>
            <h2 style={{ fontSize: 22, marginBottom: 20, color: "#1a6b3c" }}>
              Bilan de votre entretien
            </h2>
            {analyse.map((a, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: 18,
                  background: "#fafafa",
                  borderRadius: 8,
                  padding: 16,
                  borderLeft: "4px solid #1a6b3c",
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: 6 }}>
                  {a.question}
                </div>
                <div style={{ fontSize: 14, color: "#333" }}>
                  Réponse : {allAnswers[idx]}
                </div>
                <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>
                  Mots : {a.wordCount} • Mots-clés repérés :{" "}
                  {a.found.join(", ") || "Aucun"}
                </div>
              </div>
            ))}
            <button
              onClick={restart}
              style={{
                background: "#1a6b3c",
                color: "#fff",
                border: "none",
                padding: "12px 24px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 15,
                fontWeight: 600,
                marginTop: 20,
              }}
            >
              Refaire un entretien
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
