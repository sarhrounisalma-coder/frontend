import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function MesCandidatures() {
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get('/mes-candidatures')
      .then(res => setCandidatures(Array.isArray(res.data) ? res.data : res.data.data || []))
      .catch(() => setError('Impossible de charger vos candidatures.'))
      .finally(() => setLoading(false));
  }, []);

  const SkeletonCard = () => (
    <div className="offre-card" style={{ pointerEvents: 'none' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ height: '18px', width: '60%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
        <div style={{ height: '24px', width: '20%', borderRadius: '100px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      </div>
      <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
        <div style={{ height: '14px', width: '30%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
        <div style={{ height: '14px', width: '40%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      </div>
    </div>
  );

  const statutStyle = (statut) => ({
    background: statut === 'acceptee' ? '#E1F5EE' : statut === 'rejetee' ? '#FEF0F0' : '#FFF8E1',
    color: statut === 'acceptee' ? '#0F6E56' : statut === 'rejetee' ? '#A32D2D' : '#8B6914',
  });

  const statutLabel = (statut) => {
    if (statut === 'acceptee') return ' Accepté';
    if (statut === 'rejetee') return ' Refusé';
    return ' En attente';
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Mes candidatures</h1>
          <p className="page-sub">Suivi de vos candidatures envoyées</p>
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}

      {loading && (
        <div className="offres-grid">
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {!loading && candidatures.length === 0 && (
        <div className="empty">Vous n'avez pas encore postulé à une offre.</div>
      )}

      {!loading && (
        <div className="offres-grid">
          {candidatures.map((c) => (
            <div key={c.id} className="offre-card"
              onClick={() => navigate('/offres/' + c.offre?.id, { state: { offre: c.offre } })}>
              <div className="offre-top">
                <h3 className="offre-titre">{c.offre?.titre || 'Offre supprimée'}</h3>
                <span className="badge" style={statutStyle(c.statut)}>
                  {statutLabel(c.statut)}
                </span>
              </div>
              <div className="offre-meta">
                <span> {c.offre?.localisation}</span>
                <span> Postulé le : {new Date(c.created_at).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}