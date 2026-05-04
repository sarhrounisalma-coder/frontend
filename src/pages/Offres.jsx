import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import './Offres.css';

export default function Offres() {
  const [offres, setOffres] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('tous');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get('/offres')
      .then((res) => { const data = Array.isArray(res.data) ? res.data : res.data.data || []; setOffres(data); setFiltered(data); })
      .catch(() => setError('Impossible de charger les offres.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let list = offres;
    if (typeFilter !== 'tous') list = list.filter(o => o.type === typeFilter);
    if (search) list = list.filter(o => o.titre?.toLowerCase().includes(search.toLowerCase()) || o.localisation?.toLowerCase().includes(search.toLowerCase()));
    setFiltered(list);
  }, [search, typeFilter, offres]);

  const SkeletonCard = () => (
    <div className="offre-card" style={{ pointerEvents: 'none' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ height: '18px', width: '60%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
        <div style={{ height: '24px', width: '20%', borderRadius: '100px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      </div>
      <div style={{ height: '14px', width: '100%', borderRadius: '6px', marginBottom: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      <div style={{ height: '14px', width: '80%', borderRadius: '6px', marginBottom: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      <div style={{ height: '14px', width: '50%', borderRadius: '6px', marginBottom: '16px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      <div style={{ display: 'flex', gap: '12px' }}>
        <div style={{ height: '14px', width: '30%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
        <div style={{ height: '14px', width: '25%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Offres disponibles</h1>
          <p className="page-sub">Trouvez votre prochain stage ou emploi</p>
        </div>
      </div>

      <div className="filters-row">
        <input className="search-input" placeholder="  Rechercher par titre, ville..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="chips">
          {['tous', 'stage', 'emploi'].map(t => (
            <button key={t} className={`chip ${typeFilter === t ? 'active' : ''}`} onClick={() => setTypeFilter(t)}>
              {t === 'tous' ? 'Tous' : t === 'stage' ? 'Stages' : 'Emplois'}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}

      {loading && (
        <div className="offres-grid">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="empty">Aucune offre trouvée.</div>
      )}

      {!loading && (
        <div className="offres-grid">
          {filtered.map((offre) => (
            <div key={offre.id} className="offre-card" onClick={() => navigate(`/offres/${offre.id}`, { state: { offre } })}>
              <div className="offre-top">
                <h3 className="offre-titre">{offre.titre}</h3>
                <span className={`badge ${offre.type}`}>{offre.type}</span>
              </div>
              <p className="offre-desc">{offre.description}</p>
              <div className="offre-meta">
                <span>{offre.localisation}</span>
                {offre.date_limite && <span>{offre.date_limite}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}