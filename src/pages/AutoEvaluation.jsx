import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";
import "./Offres.css";

// --- DYNAMIC QUIZ DATA PER BRANCH ---
const QUIZ_DATA = {
  informatique: {
    title: "Ingénierie Informatique et Réseaux",
    icon: "",
    filieres: {
      logiciel: { nom: "Ingénierie Logicielle (MIAGE)", icon: "", color: "#3b82f6" },
      data: { nom: "Data Science & IA", icon: "", color: "#8b5cf6" },
      reseau: { nom: "Réseaux & Cybersécurité", icon: "", color: "#dc2626" },
    },
    questions: [
      { id: 1, text: "Vous aimez concevoir et coder des applications de bout en bout.", categories: { logiciel: 3, data: 1, reseau: 0 } },
      { id: 2, text: "Analyser de grands volumes de données pour y trouver des tendances vous passionne.", categories: { data: 3, logiciel: 1, reseau: 0 } },
      { id: 3, text: "Vous vous intéressez à la configuration des serveurs et à la protection contre les cyberattaques.", categories: { reseau: 3, logiciel: 0, data: 0 } },
      { id: 4, text: "Vous préférez les mathématiques appliquées et les algorithmes prédictifs (Machine Learning).", categories: { data: 3, logiciel: 0, reseau: 0 } },
      { id: 5, text: "Vous êtes fasciné par l'architecture logicielle, le clean code et les design patterns.", categories: { logiciel: 3, data: 0, reseau: 0 } },
      { id: 6, text: "Trouver des failles de sécurité dans un système vous ressemble à un défi excitant.", categories: { reseau: 3, logiciel: 1, data: 0 } },
      { id: 7, text: "Vous aimez manipuler des bases de données complexes (SQL, NoSQL).", categories: { data: 2, logiciel: 2, reseau: 0 } },
    ]
  },
  civil: {
    title: "Génie Civil, Bâtiments et Travaux Publics",
    icon: "",
    filieres: {
      btp: { nom: "Bâtiments et Travaux Publics", icon: "", color: "#d97706" },
      hydraulique: { nom: "Hydraulique et Environnement", icon: "", color: "#0ea5e9" },
    },
    questions: [
      { id: 1, text: "Vous aimez la conception et le dimensionnement des structures en béton armé ou métallique.", categories: { btp: 3, hydraulique: 0 } },
      { id: 2, text: "La gestion des ressources en eau et l'impact environnemental vous préoccupent fortement.", categories: { hydraulique: 3, btp: 0 } },
      { id: 3, text: "Vous aimez suivre l'exécution des chantiers de construction directement sur le terrain.", categories: { btp: 3, hydraulique: 1 } },
      { id: 4, text: "Le calcul des réseaux d'assainissement et des barrages vous intéresse.", categories: { hydraulique: 3, btp: 0 } },
      { id: 5, text: "L'urbanisme, les routes et l'aménagement du territoire vous passionnent.", categories: { btp: 3, hydraulique: 1 } },
    ]
  },
  industriel: {
    title: "Génie Industriel",
    icon: "",
    filieres: {
      logistique: { nom: "Logistique et Supply Chain", icon: "", color: "#16a34a" },
      qhse: { nom: "Qualité, Sécurité et Environnement", icon: "", color: "#059669" },
    },
    questions: [
      { id: 1, text: "L'optimisation des flux de marchandises et la gestion des stocks vous intéressent.", categories: { logistique: 3, qhse: 0 } },
      { id: 2, text: "Garantir la sécurité des travailleurs et le respect des normes ISO est primordial pour vous.", categories: { qhse: 3, logistique: 0 } },
      { id: 3, text: "Vous aimez planifier, organiser et réduire les coûts de transport.", categories: { logistique: 3, qhse: 0 } },
      { id: 4, text: "Vous avez un grand sens du détail pour auditer les processus de production.", categories: { qhse: 3, logistique: 1 } },
      { id: 5, text: "Gérer une chaîne d'approvisionnement internationale vous motive.", categories: { logistique: 3, qhse: 0 } },
    ]
  },
  financier: {
    title: "Génie Financier",
    icon: "",
    filieres: {
      marches: { nom: "Ingénierie Financière et Marchés", icon: "", color: "#2563eb" },
      audit: { nom: "Audit et Contrôle de Gestion", icon: "", color: "#475569" },
    },
    questions: [
      { id: 1, text: "Vous suivez avec intérêt l'actualité des marchés boursiers et des crypto-monnaies.", categories: { marches: 3, audit: 0 } },
      { id: 2, text: "Vous aimez analyser les bilans comptables et trouver des optimisations budgétaires.", categories: { audit: 3, marches: 0 } },
      { id: 3, text: "La modélisation mathématique du risque financier (trading) vous passionne.", categories: { marches: 3, audit: 0 } },
      { id: 4, text: "Vous êtes extrêmement rigoureux et aimez vérifier la conformité des états financiers.", categories: { audit: 3, marches: 0 } },
      { id: 5, text: "Évaluer la rentabilité d'un investissement complexe vous semble être un défi stimulant.", categories: { marches: 2, audit: 2 } },
    ]
  },
  iaii: {
    title: "Automatisme et Informatique Industrielle",
    icon: "",
    filieres: {
      se: { nom: "Systèmes Embarqués et IoT", icon: "", color: "#eab308" },
      automatisme: { nom: "Automatisation et Supervision", icon: "", color: "#ea580c" },
    },
    questions: [
      { id: 1, text: "Vous aimez programmer des cartes électroniques (Arduino, Raspberry Pi) et des microcontrôleurs.", categories: { se: 3, automatisme: 1 } },
      { id: 2, text: "L'automatisation des chaînes de production en usine vous fascine.", categories: { automatisme: 3, se: 0 } },
      { id: 3, text: "Concevoir des objets connectés (IoT) pour la maison intelligente ou l'industrie vous motive.", categories: { se: 3, automatisme: 0 } },
      { id: 4, text: "Vous vous intéressez à la robotique et aux systèmes de supervision industrielle (SCADA).", categories: { automatisme: 3, se: 1 } },
      { id: 5, text: "Vous aimez la conception hardware et la création de circuits imprimés (PCB).", categories: { se: 3, automatisme: 0 } },
    ]
  }
};

export default function AutoEvaluation() {
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState("select_branch"); // select_branch, intro, quiz, results
  const [selectedBranchKey, setSelectedBranchKey] = useState(null);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({});
  const [answers, setAnswers] = useState([]);

  // Fetch user profile on mount to pre-select branch
  useEffect(() => {
    axiosClient.get('/profil')
      .then(res => {
        const u = res.data;
        const profilFiliere = u.etudiant?.filiere?.toLowerCase() || '';
        
        let detectedBranch = null;
        if (profilFiliere.includes('info') || profilFiliere.includes('dev') || profilFiliere.includes('data')) detectedBranch = 'informatique';
        else if (profilFiliere.includes('civil') || profilFiliere.includes('btp')) detectedBranch = 'civil';
        else if (profilFiliere.includes('indus') || profilFiliere.includes('logist')) detectedBranch = 'industriel';
        else if (profilFiliere.includes('finan') || profilFiliere.includes('audit')) detectedBranch = 'financier';
        else if (profilFiliere.includes('auto') || profilFiliere.includes('embarqu') || profilFiliere.includes('iaii')) detectedBranch = 'iaii';

        if (detectedBranch) {
          handleBranchSelection(detectedBranch);
        } else {
          setLoading(false);
          setStep("select_branch");
        }
      })
      .catch(() => {
        // If error or not logged in properly, just show manual selection
        setLoading(false);
      });
  }, []);

  const handleBranchSelection = (branchKey) => {
    setSelectedBranchKey(branchKey);
    
    // Initialize scores based on the selected branch's filieres
    const initialScores = {};
    Object.keys(QUIZ_DATA[branchKey].filieres).forEach(key => {
      initialScores[key] = 0;
    });
    setScores(initialScores);
    
    setStep("intro");
    setLoading(false);
  };

  const handleAnswer = (score) => {
    const question = QUIZ_DATA[selectedBranchKey].questions[currentQuestion];
    const newScores = { ...scores };

    Object.entries(question.categories).forEach(([cat, points]) => {
      newScores[cat] += points * score;
    });

    setScores(newScores);
    setAnswers([...answers, score]);

    if (currentQuestion < QUIZ_DATA[selectedBranchKey].questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStep("results");
    }
  };

  const getTotalScore = () => Object.values(scores).reduce((a, b) => a + b, 0);

  const getRankedFilieres = () => {
    const total = getTotalScore();
    const branchData = QUIZ_DATA[selectedBranchKey];
    
    return Object.entries(scores)
      .map(([key, value]) => ({
        key,
        nom: branchData.filieres[key].nom,
        icon: branchData.filieres[key].icon,
        color: branchData.filieres[key].color,
        percentage: total > 0 ? Math.round((value / total) * 100) : 0,
        score: value,
      }))
      .sort((a, b) => b.score - a.score);
  };

  const resetQuiz = () => {
    const initialScores = {};
    Object.keys(QUIZ_DATA[selectedBranchKey].filieres).forEach(key => {
      initialScores[key] = 0;
    });
    setScores(initialScores);
    setCurrentQuestion(0);
    setAnswers([]);
    setStep("intro");
  };

  if (loading) {
    return <main className="page-container"><div style={{ textAlign: "center", padding: "100px", color: "#1a6b3c", fontWeight: 700 }}>Analyse de votre profil en cours...</div></main>;
  }

  // --- STEP 1: SELECT BRANCH (If not detected in profile) ---
  if (step === "select_branch") {
    return (
      <main className="page" style={{ minHeight: "100vh" }}>
        <div className="page-header">
          <div>
            <h1 className="page-title">Bienvenue dans l'Auto-Évaluation</h1>
            <p className="page-sub">Votre profil ne spécifie pas clairement votre domaine d'ingénierie. Veuillez choisir votre branche principale ci-dessous pour lancer le quiz personnalisé.</p>
          </div>
        </div>
        <section style={{ maxWidth: "800px", margin: "40px auto", textAlign: "center", padding: "0 20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
            {Object.entries(QUIZ_DATA).map(([key, data]) => (
              <button
                key={key}
                onClick={() => handleBranchSelection(key)}
                style={{
                  background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "32px 20px", cursor: "pointer", transition: "all 0.3s", boxShadow: "0 4px 6px rgba(0,0,0,0.02)"
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = "#1D9E75"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                {data.icon && <div style={{ fontSize: "40px", marginBottom: "16px" }}>{data.icon}</div>}
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#1e293b", margin: 0 }}>{data.title}</h3>
              </button>
            ))}
          </div>
        </section>
      </main>
    );
  }

  const branchData = QUIZ_DATA[selectedBranchKey];

  // --- STEP 2: INTRO ---
  if (step === "intro") {
    return (
      <main className="page" style={{ minHeight: "100vh" }}>
        <div className="page-header">
          <div>
            <h1 className="page-title">Quiz d'Auto-Évaluation</h1>
            <p className="page-sub">Spécialisation : {branchData.title}</p>
          </div>
        </div>
        <section style={{ maxWidth: "720px", margin: "40px auto", textAlign: "center", background: "#fff", padding: "48px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.03)", border: "1px solid #f1f5f9" }}>
          <p style={{ fontSize: "16px", lineHeight: 1.8, marginBottom: "40px", color: "#64748b" }}>
            Découvrez la filière de la branche <strong>{branchData.title}</strong> qui correspond le plus à vos compétences. Répondez honnêtement à ces questions pour trouver votre meilleure spécialisation.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "40px" }}>
            {Object.entries(branchData.filieres).map(([key, filiere]) => (
              <div key={key} style={{ padding: "20px", border: "1px solid #f1f5f9", borderRadius: "16px", background: "#f8fafc" }}>
                {filiere.icon && <div style={{ fontSize: "32px", marginBottom: "12px" }}>{filiere.icon}</div>}
                <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#334155", margin: 0 }}>{filiere.nom}</h3>
              </div>
            ))}
          </div>

          <button
            onClick={() => setStep("quiz")}
            style={{ background: "#1D9E75", color: "#fff", border: "none", padding: "16px 40px", borderRadius: "100px", cursor: "pointer", fontSize: "16px", fontWeight: 700, transition: "transform 0.2s" }}
            onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.target.style.transform = "scale(1)"}
          >
            Commencer le Quiz
          </button>
        </section>
      </main>
    );
  }

  // --- STEP 3: QUIZ ---
  if (step === "quiz") {
    const question = branchData.questions[currentQuestion];
    const progress = ((currentQuestion) / branchData.questions.length) * 100;

    return (
      <main className="page" style={{ minHeight: "100vh" }}>
        <div className="page-header">
          <div>
            <h1 className="page-title">Quiz d'Auto-Évaluation</h1>
            <p className="page-sub">Spécialisation : {branchData.title}</p>
          </div>
        </div>
        <section style={{ maxWidth: "720px", margin: "40px auto", background: "#fff", padding: "48px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.03)", border: "1px solid #f1f5f9" }}>
          
          <div style={{ marginBottom: "40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "14px", fontWeight: 700, color: "#64748b" }}>
              <span>Question {currentQuestion + 1} sur {branchData.questions.length}</span>
              <span style={{ color: "#1D9E75" }}>{Math.round(progress)}% complété</span>
            </div>
            <div style={{ width: "100%", height: "8px", background: "#f1f5f9", borderRadius: "100px", overflow: "hidden" }}>
              <div style={{ width: `${progress}%`, height: "100%", background: "#1D9E75", transition: "width 0.4s ease-out" }} />
            </div>
          </div>

          <h2 style={{ fontSize: "24px", marginBottom: "40px", color: "#0f172a", fontWeight: 800, lineHeight: 1.5 }}>
            {question.text}
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              { label: "Pas du tout d'accord", value: 0 },
              { label: "Plutôt pas d'accord", value: 1 },
              { label: "Neutre", value: 2 },
              { label: "Plutôt d'accord", value: 3 },
              { label: "Tout à fait d'accord", value: 4 },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                style={{ padding: "20px 24px", borderRadius: "16px", border: "2px solid #f1f5f9", background: "#fff", cursor: "pointer", fontSize: "16px", fontWeight: 600, color: "#334155", transition: "all 0.2s", textAlign: "left" }}
                onMouseOver={(e) => { e.target.style.borderColor = "#1D9E75"; e.target.style.background = "#f0faf5"; e.target.style.color = "#1D9E75"; }}
                onMouseOut={(e) => { e.target.style.borderColor = "#f1f5f9"; e.target.style.background = "#fff"; e.target.style.color = "#334155"; }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>
      </main>
    );
  }

  // --- STEP 4: RESULTS ---
  if (step === "results") {
    const ranked = getRankedFilieres();
    const topFiliere = ranked[0];

    return (
      <main className="page">
        <div className="page-header">
          <div>
            <h1 className="page-title">Vos Résultats</h1>
            <p className="page-sub">Basé sur vos réponses dans la branche {branchData.title}</p>
          </div>
        </div>
        <section style={{ maxWidth: "720px", margin: "40px auto", background: "#fff", padding: "48px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.03)", border: "1px solid #f1f5f9" }}>
          
          <div style={{ background: "linear-gradient(135deg, " + topFiliere.color + " 0%, #1e293b 100%)", color: "#fff", padding: "40px", borderRadius: "20px", marginBottom: "40px", textAlign: "center", position: "relative", overflow: "hidden", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize: "12px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "16px", opacity: 0.9 }}>Votre filière idéale</div>
            {topFiliere.icon && <div style={{ fontSize: "48px", marginBottom: "16px" }}>{topFiliere.icon}</div>}
            <h2 style={{ fontSize: "32px", marginBottom: "12px", fontWeight: 800 }}>{topFiliere.nom}</h2>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.2)", padding: "8px 16px", borderRadius: "100px", fontSize: "16px", fontWeight: 700 }}>
              Taux de compatibilité : {topFiliere.percentage}%
            </div>
          </div>

          <div style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#1e293b", marginBottom: "24px" }}>Détail de votre profil</h3>
            {ranked.map((filiere) => (
              <div key={filiere.key} style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ fontSize: "15px", fontWeight: 700, color: "#334155" }}>
                    {filiere.nom}
                  </span>
                  <span style={{ fontSize: "15px", fontWeight: 800, color: filiere.color }}>{filiere.percentage}%</span>
                </div>
                <div style={{ width: "100%", height: "10px", background: "#f1f5f9", borderRadius: "100px", overflow: "hidden" }}>
                  <div style={{ width: `${filiere.percentage}%`, height: "100%", background: filiere.color, borderRadius: "100px" }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={resetQuiz}
              style={{ background: "#f1f5f9", color: "#334155", border: "none", padding: "16px 32px", borderRadius: "100px", cursor: "pointer", fontSize: "15px", fontWeight: 700, transition: "background 0.2s" }}
              onMouseOver={(e) => e.target.style.background = "#e2e8f0"}
              onMouseOut={(e) => e.target.style.background = "#f1f5f9"}
            >
              Refaire le quiz
            </button>
            <button
              onClick={() => (window.location.href = "/orientation")}
              style={{ background: "#1D9E75", color: "#fff", border: "none", padding: "16px 32px", borderRadius: "100px", cursor: "pointer", fontSize: "15px", fontWeight: 700, transition: "opacity 0.2s" }}
              onMouseOver={(e) => e.target.style.opacity = "0.9"}
              onMouseOut={(e) => e.target.style.opacity = "1"}
            >
              Explorer cette filière
            </button>
          </div>
        </section>
      </main>
    );
  }
}
