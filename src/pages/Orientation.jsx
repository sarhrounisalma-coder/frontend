import { useState } from "react";
import "./Offres.css";

const ORIENTATION_DATA = [
  {
    id: "iir",
    name: "Ingénierie Informatique et Réseaux",
    icon: "",
    description: "Conception, développement et sécurisation des systèmes d'information pour répondre aux enjeux de la transformation digitale.",
    filieres: [
      {
        id: "miage",
        name: "MIAGE (Méthodes Info Appliquées à la Gestion)",
        description: "Double compétence en informatique et en gestion d'entreprise, pour concevoir des systèmes d'information alignés sur la stratégie managériale.",
        salaire: "10 000 - 15 000 MAD / mois",
        postes: ["Chef de Projet IT", "Consultant Fonctionnel ERP", "Ingénieur d'Études et Développement", "Business Analyst"],
        competences: ["Gestion de Projet Agile", "ERP / CRM (SAP, Salesforce)", "Développement Full-Stack", "UML / Modélisation"],
        matieres: ["Génie Logiciel", "Systèmes d'Information", "Comptabilité et Finance", "Développement Web & Mobile", "Bases de Données"]
      },
      {
        id: "sir",
        name: "Systèmes d'Information et Cybersécurité",
        description: "Expertise en administration des réseaux, cloud computing et sécurisation des infrastructures informatiques critiques.",
        salaire: "11 000 - 16 000 MAD / mois",
        postes: ["Ingénieur Réseaux et Sécurité", "Consultant Cybersécurité", "Administrateur Cloud / DevOps", "Auditeur SI"],
        competences: ["Administration Linux/Windows Server", "Sécurité Réseau (Firewall, VPN)", "Cloud (AWS, Azure)", "DevSecOps", "Cryptographie"],
        matieres: ["Architecture des Réseaux", "Sécurité des SI", "Administration Système", "Virtualisation et Cloud", "Routage et Commutation"]
      },
      {
        id: "ia",
        name: "Intelligence Artificielle & Data Science",
        description: "Analyse de très grandes quantités de données et création de modèles prédictifs complexes basés sur l'IA.",
        salaire: "12 000 - 18 000 MAD / mois",
        postes: ["Data Scientist", "Ingénieur Intelligence Artificielle", "Data Engineer", "Machine Learning Engineer"],
        competences: ["Python / R", "Machine Learning & Deep Learning", "Big Data (Hadoop, Spark)", "Data Visualization", "Analyse Prédictive"],
        matieres: ["Mathématiques Appliquées", "Algorithmique Avancée", "Apprentissage Automatique", "Statistiques & Probabilités", "Bases de Données NoSQL"]
      }
    ]
  },
  {
    id: "gc",
    name: "Génie Civil, Bâtiments et Travaux Publics",
    icon: "",
    description: "Conception, dimensionnement, réalisation et gestion d'infrastructures, de bâtiments et d'ouvrages d'art.",
    filieres: [
      {
        id: "btp",
        name: "Bâtiments et Travaux Publics",
        description: "Formation de haut niveau pour diriger des chantiers, concevoir des structures complexes et gérer des projets de construction.",
        salaire: "9 000 - 14 000 MAD / mois",
        postes: ["Ingénieur Travaux", "Ingénieur Bureau d'Études", "Conducteur de Travaux", "Chef de Projet Construction"],
        competences: ["Calcul de Structure", "Maîtrise d'AutoCAD / Revit", "Gestion de Chantier", "Topographie", "Normes de Sécurité"],
        matieres: ["Résistance des Matériaux (RDM)", "Mécanique des Sols", "Béton Armé et Précontraint", "Hydraulique", "Dessin Assisté par Ordinateur"]
      },
      {
        id: "hydraulique",
        name: "Hydraulique et Environnement",
        description: "Conception d'aménagements hydrauliques et gestion des ressources en eau dans le respect de l'environnement.",
        salaire: "9 500 - 14 500 MAD / mois",
        postes: ["Ingénieur Hydraulicien", "Chef de Projet Environnement", "Ingénieur Eau et Assainissement"],
        competences: ["Hydraulique Urbaine", "Traitement des Eaux", "Étude d'Impact Environnemental", "SIG"],
        matieres: ["Mécanique des Fluides", "Hydrologie", "Chimie des Eaux", "Aménagements Hydrauliques", "Écologie Industrielle"]
      }
    ]
  },
  {
    id: "gi",
    name: "Génie Industriel",
    icon: "",
    description: "Optimisation des processus de production, amélioration continue, gestion de la qualité et de la supply chain.",
    filieres: [
      {
        id: "logistique",
        name: "Logistique et Supply Chain",
        description: "Gestion des flux physiques et d'information, de l'approvisionnement en matières premières jusqu'au client final.",
        salaire: "9 000 - 13 000 MAD / mois",
        postes: ["Supply Chain Manager", "Ingénieur Logistique", "Acheteur Industriel", "Responsable Magasin"],
        competences: ["Gestion des Flux et Stocks", "Lean Management", "SAP / ERP Industriel", "Transport et Logistique"],
        matieres: ["Recherche Opérationnelle", "Gestion de Production", "Supply Chain Management", "Achats et Négociation"]
      },
      {
        id: "qhse",
        name: "Qualité, Sécurité et Environnement",
        description: "Mise en place de systèmes de management intégrés pour optimiser la qualité tout en garantissant la sécurité.",
        salaire: "9 000 - 14 000 MAD / mois",
        postes: ["Ingénieur QHSE", "Responsable Amélioration Continue", "Auditeur Qualité"],
        competences: ["Normes ISO (9001, 14001, 45001)", "Audit Qualité", "Six Sigma", "Prévention des Risques"],
        matieres: ["Management de la Qualité", "Sécurité Industrielle", "Ergonomie", "Droit de l'Environnement"]
      }
    ]
  },
  {
    id: "gf",
    name: "Génie Financier",
    icon: "",
    description: "Modélisation financière, analyse des marchés de capitaux, gestion des risques et audit.",
    filieres: [
      {
        id: "finance_marche",
        name: "Ingénierie Financière et Marchés",
        description: "Formation pointue en finance de marché, évaluation des sociétés et trading.",
        salaire: "11 000 - 18 000 MAD / mois",
        postes: ["Analyste Financier", "Risk Manager", "Trader", "Gérant de Portefeuille"],
        competences: ["Modélisation Financière", "Analyse Quantitative", "Trading", "Gestion des Risques (VaR)"],
        matieres: ["Mathématiques Financières", "Marchés Financiers", "Produits Dérivés", "Gestion de Portefeuille"]
      },
      {
        id: "audit",
        name: "Audit et Contrôle de Gestion",
        description: "Expertise en finance d'entreprise, audit financier, et pilotage de la performance.",
        salaire: "10 000 - 15 000 MAD / mois",
        postes: ["Auditeur Financier", "Contrôleur de Gestion", "Directeur Administratif et Financier (DAF)"],
        competences: ["Analyse de Bilans", "Normes IFRS", "Audit", "Tableaux de Bord"],
        matieres: ["Comptabilité Approfondie", "Contrôle de Gestion", "Fiscalité d'Entreprise", "Audit Interne et Externe"]
      }
    ]
  },
  {
    id: "iaii",
    name: "Automatisme et Informatique Industrielle",
    icon: "",
    description: "Conception de systèmes automatisés, robotique et systèmes embarqués pour l'industrie 4.0.",
    filieres: [
      {
        id: "se",
        name: "Systèmes Embarqués et IoT",
        description: "Conception de cartes électroniques, programmation de microcontrôleurs et internet des objets.",
        salaire: "10 000 - 15 000 MAD / mois",
        postes: ["Ingénieur Systèmes Embarqués", "Développeur IoT", "Architecte Hardware"],
        competences: ["Programmation C / C++", "Microcontrôleurs", "Conception PCB", "Internet of Things (IoT)"],
        matieres: ["Électronique Numérique", "Architecture des Processeurs", "Réseaux de Capteurs", "Traitement du Signal"]
      },
      {
        id: "automatisme",
        name: "Automatisation et Supervision",
        description: "Automatisation des chaînes de production et développement de systèmes de supervision industrielle (SCADA).",
        salaire: "9 500 - 14 000 MAD / mois",
        postes: ["Automaticien", "Ingénieur SCADA", "Chef de Projet Industriel"],
        competences: ["Automates Programmables (API)", "SCADA", "Robotique", "Réseaux Industriels"],
        matieres: ["Automatique Avancée", "Supervision Industrielle", "Robotique", "Asservissement Numérique"]
      }
    ]
  }
];

export default function Orientation() {
  const [selectedBranchId, setSelectedBranchId] = useState(ORIENTATION_DATA[0].id);
  const [selectedFiliereId, setSelectedFiliereId] = useState(ORIENTATION_DATA[0].filieres[0].id);
  const [animationKey, setAnimationKey] = useState(0);

  const selectedBranch = ORIENTATION_DATA.find((b) => b.id === selectedBranchId);
  const selectedFiliere = selectedBranch.filieres.find((f) => f.id === selectedFiliereId) || selectedBranch.filieres[0];

  const handleBranchClick = (branchId) => {
    setSelectedBranchId(branchId);
    const branch = ORIENTATION_DATA.find((b) => b.id === branchId);
    if (branch && branch.filieres.length > 0) {
      setSelectedFiliereId(branch.filieres[0].id);
    }
    setAnimationKey(prev => prev + 1);
  };

  const handleFiliereClick = (filiereId) => {
    setSelectedFiliereId(filiereId);
    setAnimationKey(prev => prev + 1);
  };

  return (
    <main className="page-container" style={{ padding: "0", background: "#f4f7f6", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
          @keyframes slideUpFade {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-content {
            animation: slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          .branch-btn {
            background: #fff;
            border: 1.5px solid #e2e8f0;
            color: #475569;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .branch-btn:hover {
            border-color: #1D9E75;
            color: #1D9E75;
            transform: translateY(-3px);
            box-shadow: 0 8px 16px rgba(29, 158, 117, 0.12);
          }
          .branch-btn.active {
            background: linear-gradient(135deg, #1a6b3c 0%, #208b4e 100%);
            border-color: transparent;
            color: #fff;
            box-shadow: 0 10px 24px rgba(26, 107, 60, 0.3);
            transform: translateY(-3px);
          }
          .filiere-tab {
            color: #64748b;
            transition: all 0.3s ease;
          }
          .filiere-tab:hover {
            color: #1e293b;
          }
          .filiere-tab.active {
            background: #fff;
            color: #1a6b3c;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          .pill-badge {
            transition: all 0.2s ease;
            background: #fff;
            border: 1px solid #e2e8f0;
          }
          .pill-badge:hover {
            border-color: #1D9E75;
            background: #f0faf5;
            color: #1D9E75;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(29, 158, 117, 0.08);
          }
          .pattern-bg {
            background-color: #1a6b3c;
            background-image: radial-gradient(#208b4e 1px, transparent 1px);
            background-size: 20px 20px;
          }
        `}
      </style>

      {/* HEADER SECTION */}
      <div
        className="pattern-bg"
        style={{
          color: "#fff",
          padding: "70px 20px 90px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
            <h1 style={{ fontSize: "40px", fontWeight: 800, margin: 0, letterSpacing: "-0.5px" }}>Orientation Filières</h1>
          </div>
          <p style={{ fontSize: "17px", opacity: 0.9, maxWidth: "700px", margin: "0 auto", lineHeight: 1.6, fontWeight: 400 }}>
            Découvrez les débouchés professionnels, les salaires et les compétences requises pour chaque filière d'ingénierie à l'EMSI.
          </p>
        </div>
        {/* Decorative gradient overlay */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(180deg, rgba(26,107,60,0) 0%, rgba(26,107,60,0.8) 100%)", zIndex: 1 }}></div>
      </div>

      <section style={{ maxWidth: "1300px", margin: "-40px auto 60px", padding: "0 20px", position: "relative", zIndex: 10, display: "flex", gap: "32px", alignItems: "flex-start", flexWrap: "wrap" }}>
        
        {/* LEFT SIDEBAR: BRANCH BUTTONS */}
        <div style={{ flexShrink: 0, width: "320px", display: "flex", flexDirection: "column", gap: "10px", background: "#fff", padding: "24px 20px", borderRadius: "24px", boxShadow: "0 20px 40px rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.05)", position: "sticky", top: "100px" }}>
          <h3 style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase", letterSpacing: "1.2px", marginBottom: "12px", marginLeft: "12px", fontWeight: 700 }}>
            Domaines EMSI
          </h3>
          {ORIENTATION_DATA.map((branch) => (
            <button
              key={branch.id}
              onClick={() => handleBranchClick(branch.id)}
              className={`branch-btn ${selectedBranchId === branch.id ? "active" : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "16px 20px",
                borderRadius: "16px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                width: "100%",
                textAlign: "left"
              }}
            >
              {branch.icon && <span style={{ fontSize: "20px" }}>{branch.icon}</span>}
              <span style={{ flex: 1, lineHeight: 1.4 }}>{branch.name}</span>
              {selectedBranchId === branch.id && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ opacity: 0.8 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          ))}
        </div>

        {/* RIGHT CONTENT: DETAILS CARD - ANIMATED WRAPPER */}
        <div key={animationKey} className="animate-content" style={{ flex: 1, minWidth: "600px" }}>
          <div style={{ background: "#fff", borderRadius: "24px", padding: "48px", boxShadow: "0 20px 40px rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.05)" }}>
            
            <div style={{ textAlign: "center", marginBottom: "48px", position: "relative" }}>
              <h2 style={{ fontSize: "32px", color: "#1e293b", marginBottom: "16px", fontWeight: 800, letterSpacing: "-0.5px" }}>{selectedBranch.name}</h2>
              <p style={{ fontSize: "16px", color: "#64748b", maxWidth: "800px", margin: "0 auto", lineHeight: 1.7 }}>{selectedBranch.description}</p>
            </div>

            {/* SEGMENTED CONTROL FOR FILIERES */}
            {selectedBranch.filieres.length > 1 && (
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "40px" }}>
                <div style={{ display: "inline-flex", background: "#f1f5f9", padding: "6px", borderRadius: "100px" }}>
                  {selectedBranch.filieres.map((filiere) => (
                    <button
                      key={filiere.id}
                      onClick={() => handleFiliereClick(filiere.id)}
                      className={`filiere-tab ${selectedFiliereId === filiere.id ? "active" : ""}`}
                      style={{
                        border: "none",
                        background: selectedFiliereId === filiere.id ? "#fff" : "transparent",
                        padding: "12px 28px",
                        borderRadius: "100px",
                        fontSize: "15px",
                        fontWeight: selectedFiliereId === filiere.id ? 700 : 600,
                        cursor: "pointer",
                      }}
                    >
                      {filiere.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* FILIERE CONTENT */}
            <div style={{ background: "#fafafa", border: "1px solid #f1f5f9", borderRadius: "20px", padding: "40px" }}>
              <div style={{ marginBottom: "36px" }}>
                <div style={{ display: "inline-block", background: "rgba(29, 158, 117, 0.1)", color: "#1D9E75", padding: "6px 12px", borderRadius: "8px", fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px" }}>
                  Spécialité
                </div>
                <h3 style={{ fontSize: "26px", color: "#0f172a", marginBottom: "16px", fontWeight: 800 }}>
                  {selectedFiliere.name}
                </h3>
                <p style={{ fontSize: "15px", color: "#475569", lineHeight: 1.7, maxWidth: "900px" }}>
                  {selectedFiliere.description}
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" }}>
                
                {/* LEFT COLUMN: SALARY & POSTES */}
                <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                  
                  {/* SALARY CARD */}
                  <div style={{ background: "linear-gradient(135deg, #1D9E75 0%, #15805e 100%)", padding: "28px", borderRadius: "16px", color: "#fff", boxShadow: "0 10px 20px rgba(29, 158, 117, 0.2)", position: "relative", overflow: "hidden" }}>
                    <div style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", opacity: 0.9 }}>
                      Estimation Salaire Débutant
                    </div>
                    <div style={{ fontSize: "28px", fontWeight: 800 }}>
                      {selectedFiliere.salaire}
                    </div>
                  </div>

                  {/* POSTES */}
                  <div>
                    <h4 style={{ fontSize: "15px", color: "#64748b", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
                      Postes du travail possibles
                    </h4>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                      {selectedFiliere.postes.map((poste, idx) => (
                         <span key={idx} className="pill-badge" style={{ color: "#334155", padding: "10px 18px", borderRadius: "100px", fontSize: "14px", fontWeight: 600, cursor: "default" }}>
                          {poste}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: COMPETENCES & MATIERES */}
                <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                  
                  {/* COMPETENCES */}
                  <div>
                    <h4 style={{ fontSize: "15px", color: "#64748b", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
                      Compétences Clés
                    </h4>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                      {selectedFiliere.competences.map((comp, idx) => (
                        <span key={idx} className="pill-badge" style={{ color: "#334155", padding: "10px 18px", borderRadius: "100px", fontSize: "14px", fontWeight: 600, cursor: "default" }}>
                          <span style={{ color: "#1D9E75", marginRight: "6px" }}>✓</span>{comp}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* MATIERES */}
                  <div style={{ background: "#fff", padding: "24px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
                    <h4 style={{ fontSize: "15px", color: "#64748b", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
                      Matières à maîtriser
                    </h4>
                    <ul style={{ listStyleType: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                      {selectedFiliere.matieres.map((matiere, idx) => (
                        <li key={idx} style={{ fontSize: "15px", color: "#334155", display: "flex", alignItems: "center", gap: "12px", fontWeight: 500 }}>
                          <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "rgba(29, 158, 117, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#1D9E75", flexShrink: 0 }}>
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                          {matiere}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
