import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

export default function DetailOffre() {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, isRole } = useAuth();
  const [offre, setOffre] = useState(state?.offre || null);
  const [loading, setLoading] = useState(!offre);
  const [candidatureMsg, setCandidatureMsg] = useState('');
  const [candidatureLoading, setCandidatureLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [cv, setCv] = useState(null);
  const [motivation, setMotivation] = useState('');

  useEffect(() => {
    if (!offre) {
      axiosClient.get(`/offres/${id}`)
        .then(res => setOffre(res.data))
        .catch(() => navigate('/offres'))
        .finally(() => setLoading(false));
    }
  }, []);

  const postuler = async () => {
    if (!cv) {
      setCandidatureMsg(' Veuillez joindre votre CV.');
      return;
    }
    setCandidatureLoading(true);
    try {
      const formData = new FormData();
      formData.append('cv', cv);
      if (motivation) formData.append('motivation', motivation);
      await axiosClient.post(`/offres/${id}/postuler`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setCandidatureMsg(' Candidature envoyée avec succès !');
      setShowForm(false);
    } catch (err) {
      setCandidatureMsg(' ' + (err.response?.data?.message || 'Erreur lors de la candidature.'));
    } finally {
      setCandidatureLoading(false);
    }
  };

  if (loading) return <div className="loading">Chargement...</div>;
  if (!offre) return null;

  return (
    <div className="page">
      <button className="back-btn" onClick={() => navigate('/offres')}>← Retour aux offres</button>
      <div className="detail-card">
        <div className="detail-header">
          <h1 className="detail-titre">{offre.titre}</h1>
          <span className={`badge ${offre.type}`}>{offre.type}</span>
        </div>
        <div className="detail-meta">
          <span> {offre.localisation}</span>
          {offre.date_limite && <span> Date limite : <strong>{offre.date_limite}</strong></span>}
          {offre.entreprise?.name && <span> {offre.entreprise.name}</span>}
        </div>
        <hr className="divider" />
        <div className="section-label">Description du poste</div>
        <p className="detail-desc">{offre.description}</p>

        {offre.competences && (
          <>
            <hr className="divider" />
            <div className="section-label">Compétences requises</div>
            <p className="detail-desc">{offre.competences}</p>
          </>
        )}

        <div className="detail-actions">
          {candidatureMsg && (
            <div className={`alert ${candidatureMsg.startsWith('') ? 'alert-success' : 'alert-error'}`}>
              {candidatureMsg}
            </div>
          )}

          {!token && (
            <p className="auth-link">
              <span onClick={() => navigate('/login')} style={{ cursor: 'pointer', color: '#1D9E75', fontWeight: 500 }}>
                Connectez-vous
              </span>{' '}pour postuler à cette offre.
            </p>
          )}

          {token && isRole('etudiant') && !candidatureMsg && (
            <>
              {!showForm ? (
                <button
                  className="btn-primary"
                  style={{ width: 'auto', padding: '10px 28px' }}
                  onClick={() => setShowForm(true)}
                >
                  Postuler maintenant
                </button>
              ) : (
                <div style={{
                  background: '#f5f8f5',
                  border: '1.5px solid #d4dbd6',
                  borderRadius: '12px',
                  padding: '28px',
                  marginTop: '16px',
                }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '20px', color: '#111' }}>
                     Envoyer votre candidature
                  </h3>

                  {/* Upload CV */}
                  <div style={{ marginBottom: '18px' }}>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: '#2d3530' }}>
                      CV (PDF) *
                    </label>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={e => setCv(e.target.files[0])}
                      style={{
                              width: '100%',
                              padding: '10px',
                              border: '1.5px solid #d4dbd6',
                              borderRadius: '8px',
                              background: '#fff',
                              cursor: 'pointer',
                              fontSize: '14px',
                            }}
                    />
                    {cv && (
                      <p style={{ fontSize: '12px', color: '#25964f', marginTop: '6px' }}>
                         {cv.name}
                      </p>
                    )}
                  </div>

                  {/* Lettre de motivation */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: '#2d3530' }}>
                      Lettre de motivation (optionnel)
                    </label>
                    <textarea
                      value={motivation}
                      onChange={e => setMotivation(e.target.value)}
                      placeholder="Présentez-vous et expliquez pourquoi vous êtes intéressé par ce poste..."
                      rows={5}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1.5px solid #d4dbd6',
                        borderRadius: '8px',
                        fontSize: '14px',
                        resize: 'vertical',
                        fontFamily: 'inherit',
                      }}
                    />
                  </div>

                  {/* Boutons */}
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      className="btn-primary"
                      style={{ padding: '10px 28px' }}
                      onClick={postuler}
                      disabled={candidatureLoading}
                    >
                      {candidatureLoading ? 'Envoi en cours...' : 'Envoyer ma candidature'}
                    </button>
                    <button
                      onClick={() => { setShowForm(false); setCv(null); setMotivation(''); }}
                      style={{
                        padding: '10px 20px',
                        background: 'transparent',
                        border: '1.5px solid #d4dbd6',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        color: '#666',
                      }}
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {token && isRole('entreprise') && (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Vous êtes connecté en tant qu'entreprise.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}