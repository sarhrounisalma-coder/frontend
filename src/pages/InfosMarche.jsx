import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import './Offres.css';

export default function InfosMarche() {
  const [infos, setInfos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get('/infos-marche')
      .then(res => setInfos(Array.isArray(res.data) ? res.data : res.data.data || []))
      .catch(() => setError('Impossible de charger les informations.'))
      .finally(() => setLoading(false));
  }, []);

  const SkeletonCard = () => (
    <div className="offre-card" style={{ pointerEvents: 'none' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ height: '18px', width: '55%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
        <div style={{ height: '24px', width: '18%', borderRadius: '100px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      </div>
      <div style={{ height: '14px', width: '100%', borderRadius: '6px', marginBottom: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      <div style={{ height: '14px', width: '85%', borderRadius: '6px', marginBottom: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      <div style={{ height: '14px', width: '60%', borderRadius: '6px', marginBottom: '20px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      <div style={{ height: '12px', width: '25%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
    </div>
  );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Marché du travail</h1>
          <p className="page-sub">Informations et tendances du marché professionnel</p>
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}

      {loading && (
        <div className="offres-grid" style={{ marginTop: '1.5rem' }}>
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {!loading && infos.length === 0 && (
        <div className="empty">Aucune information disponible pour l'instant.</div>
      )}

      {!loading && (
        <div className="offres-grid" style={{ marginTop: '1.5rem' }}>
          {infos.map((info) => (
            <div key={info.id} className="offre-card"
              onClick={() => navigate('/infos-marche/' + info.id)}>
              <div className="offre-top">
                <h3 className="offre-titre">{info.titre}</h3>
                {info.categorie && <span className="badge stage">{info.categorie}</span>}
              </div>
              <p className="offre-desc">{info.contenu}</p>
              <div className="offre-meta">
                {info.created_at && (
                  <span>{new Date(info.created_at).toLocaleDateString('fr-FR')}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}