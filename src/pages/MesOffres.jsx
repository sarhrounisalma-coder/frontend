import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function MesOffres() {
  const [offres, setOffres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [candidaturesOffre, setCandidaturesOffre] = useState(null);
  const [candidatures, setCandidatures] = useState([]);
  const [candidaturesLoading, setCandidaturesLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get('/mes-offres')
      .then(res => setOffres(Array.isArray(res.data) ? res.data : res.data.data || []))
      .catch(() => setError('Impossible de charger vos offres.'))
      .finally(() => setLoading(false));
  }, []);

  const voirCandidatures = async (offre) => {
    setCandidaturesOffre(offre);
    setCandidaturesLoading(true);
    try {
      const res = await axiosClient.get('/offres/' + offre.id + '/candidatures');
      setCandidatures(Array.isArray(res.data) ? res.data : res.data.data || []);
    } catch {
      setCandidatures([]);
    } finally {
      setCandidaturesLoading(false);
    }
  };

  const changerStatut = async (candidatureId, statut) => {
    try {
      await axiosClient.patch('/candidatures/' + candidatureId + '/statut', { statut });
      setCandidatures(prev =>
        prev.map(c => c.id === candidatureId ? { ...c, statut } : c)
      );
    } catch {
      alert('Erreur lors du changement de statut.');
    }
  };

  const supprimer = async (id, e) => {
    e.stopPropagation();
    if (!confirm('Supprimer cette offre ?')) return;
    try {
      await axiosClient.delete('/offres/' + id);
      setOffres(offres.filter(o => o.id !== id));
    } catch {
      alert('Erreur lors de la suppression.');
    }
  };

  const statutColor = (statut) => {
    if (statut === 'acceptee') return { background: '#E1F5EE', color: '#0F6E56' };
    if (statut === 'rejetee') return { background: '#FEF0F0', color: '#A32D2D' };
    return { background: '#FFF8E1', color: '#8B6914' };
  };

  const statutLabel = (statut) => {
    if (statut === 'acceptee') return ' Acceptée';
    if (statut === 'rejetee') return ' Rejetée';
    return ' En attente';
  };

  const cvUrl = (path) => 'http://localhost:8000/storage/' + path;

  return (
    <div className="page">

      {candidaturesOffre && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px',
        }}>
          <div style={{
            background: '#fff', borderRadius: '16px', width: '100%',
            maxWidth: '720px', maxHeight: '85vh', overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          }}>
            <div style={{
              padding: '24px 28px', borderBottom: '1px solid #eaf0eb',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
                  Candidatures reçues
                </h2>
                <p style={{ fontSize: '13px', color: '#888', margin: '4px 0 0' }}>
                  {candidaturesOffre.titre}
                </p>
              </div>
              <button onClick={() => setCandidaturesOffre(null)} style={{
                background: '#f5f5f5', border: 'none', borderRadius: '50%',
                width: '36px', height: '36px', cursor: 'pointer', fontSize: '18px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}> </button>
            </div>

            <div style={{ padding: '20px 28px', overflowY: 'auto', flex: 1 }}>
              {candidaturesLoading && <p style={{ color: '#888' }}>Chargement...</p>}

              {!candidaturesLoading && candidatures.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', color: '#aaa' }}>
                  <p>Aucune candidature reçue pour cette offre.</p>
                </div>
              )}

              {candidatures.map(c => (
                <div key={c.id} style={{
                  border: '1.5px solid #eaf0eb', borderRadius: '12px',
                  padding: '20px', marginBottom: '14px', background: '#fafafa',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '4px' }}>
                        {c.etudiant?.name || 'Étudiant'}
                      </div>
                      <div style={{ fontSize: '13px', color: '#666', marginBottom: '4px' }}>
                        {c.etudiant?.email || '—'}
                      </div>
                      <div style={{ fontSize: '12px', color: '#aaa' }}>
                        Postulé le : {new Date(c.created_at).toLocaleDateString('fr-FR')}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                      <span style={{
                        fontSize: '12px', padding: '4px 12px', borderRadius: '100px',
                        fontWeight: 600, ...statutColor(c.statut)
                      }}>
                        {statutLabel(c.statut)}
                      </span>

                      {c.cv_path && (
                        
                          <a href={cvUrl(c.cv_path)}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            fontSize: '12px', padding: '6px 14px', borderRadius: '8px',
                            background: '#E1F5EE', color: '#0F6E56', fontWeight: 600,
                            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px',
                          }}
                        >
                           Télécharger CV
                        </a>
                      )}
                    </div>
                  </div>

                  {c.message && (
                    <div style={{
                      marginTop: '14px', padding: '12px 16px',
                      background: '#fff', border: '1px solid #eaf0eb',
                      borderRadius: '8px', fontSize: '13px', color: '#444',
                      lineHeight: 1.7, fontStyle: 'italic',
                    }}>
                      "{c.message}"
                    </div>
                  )}

                  {c.statut === 'en_attente' && (
                    <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                      <button onClick={() => changerStatut(c.id, 'acceptee')} style={{
                        fontSize: '12px', padding: '7px 16px', borderRadius: '8px',
                        background: '#E1F5EE', color: '#0F6E56', border: '1px solid #a8e6c0',
                        cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit',
                      }}>
                         Accepter
                      </button>
                      <button onClick={() => changerStatut(c.id, 'rejetee')} style={{
                        fontSize: '12px', padding: '7px 16px', borderRadius: '8px',
                        background: '#FEF0F0', color: '#A32D2D', border: '1px solid #FCCFCF',
                        cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit',
                      }}>
                         Rejeter
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Mes offres publiées</h1>
          <p className="page-sub">Gérez vos offres de stage et d'emploi</p>
        </div>
        <button className="nav-btn-primary" onClick={() => navigate('/creer')}
          style={{ padding: '9px 18px' }}>
          + Nouvelle offre
        </button>
      </div>

      {loading && <div className="loading">Chargement...</div>}
      {error && <div className="alert error">{error}</div>}
      {!loading && offres.length === 0 && (
        <div className="empty">Vous n'avez pas encore publié d'offre.</div>
      )}

      <div className="offres-grid">
        {offres.map((offre) => (
          <div key={offre.id} className="offre-card">
            <div className="offre-top">
              <h3 className="offre-titre">{offre.titre}</h3>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span className={'badge ' + offre.type}>{offre.type}</span>
                <span style={{
                  fontSize: '11px', padding: '3px 10px', borderRadius: '100px',
                  background: offre.statut === 'valide' ? '#E1F5EE' : '#FFF8E1',
                  color: offre.statut === 'valide' ? '#0F6E56' : '#8B6914'
                }}>
                  {offre.statut === 'valide' ? ' Validée' : ' En attente'}
                </span>
              </div>
            </div>
            <p className="offre-desc">{offre.description}</p>
            <div className="offre-meta">
              <span> {offre.localisation}</span>
              {offre.date_limite && <span> {offre.date_limite}</span>}
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
              <button style={{
                fontSize: '12px', padding: '6px 14px', borderRadius: '10px',
                border: '1px solid #a8e6c0', background: '#E1F5EE',
                color: '#0F6E56', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
              }}
                onClick={() => voirCandidatures(offre)}>
                 Voir candidatures
              </button>
              <button className="btn-cancel"
                style={{ fontSize: '12px', padding: '6px 14px' }}
                onClick={() => navigate('/offres/' + offre.id + '/modifier', { state: { offre } })}>
                 Modifier
              </button>
              <button style={{
                fontSize: '12px', padding: '6px 14px', borderRadius: '10px',
                border: '1px solid #FCCFCF', background: '#FEF0F0',
                color: '#A32D2D', cursor: 'pointer', fontFamily: 'inherit'
              }}
                onClick={(e) => supprimer(offre.id, e)}>
                 Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}