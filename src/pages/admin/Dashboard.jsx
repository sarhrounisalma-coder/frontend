import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';

export default function Dashboard() {
  const { isRole } = useAuth();
  const navigate = useNavigate();
  const [offresEnAttente, setOffresEnAttente] = useState([]);
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [candidatures, setCandidatures] = useState([]);
  const [infos, setInfos] = useState([]);
  const [onglet, setOnglet] = useState('stats');
  const [loading, setLoading] = useState(true);
  const [newInfo, setNewInfo] = useState({ titre: '', contenu: '', categorie: '' });
  const [infoMsg, setInfoMsg] = useState('');

  useEffect(() => {
    if (!isRole('admin')) { navigate('/offres'); return; }
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [o, u, c, i] = await Promise.all([
        axiosClient.get('/admin/offres/en-attente'),
        axiosClient.get('/admin/utilisateurs'),
        axiosClient.get('/admin/candidatures'),
        axiosClient.get('/infos-marche'),
      ]);
      setOffresEnAttente(Array.isArray(o.data) ? o.data : o.data.data || []);
      setUtilisateurs(Array.isArray(u.data) ? u.data : u.data.data || []);
      setCandidatures(Array.isArray(c.data) ? c.data : c.data.data || []);
      setInfos(Array.isArray(i.data) ? i.data : i.data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const validerOffre = async (id, statut) => {
    try {
      await axiosClient.put(`/admin/offres/${id}/valider`, { statut });
      setOffresEnAttente(offresEnAttente.filter(o => o.id !== id));
    } catch { alert('Erreur lors de la validation.'); }
  };

  const supprimerUtilisateur = async (id) => {
    if (!confirm('Supprimer cet utilisateur ?')) return;
    try {
      await axiosClient.delete(`/admin/utilisateurs/${id}`);
      setUtilisateurs(utilisateurs.filter(u => u.id !== id));
    } catch { alert('Erreur lors de la suppression.'); }
  };

  const bloquerUtilisateur = async (id) => {
    try {
      const res = await axiosClient.patch(`/admin/utilisateurs/${id}/bloquer`);
      setUtilisateurs(prev =>
        prev.map(u => u.id === id ? { ...u, is_blocked: res.data.is_blocked } : u)
      );
    } catch { alert('Erreur.'); }
  };

  const ajouterInfo = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/admin/infos-marche', newInfo);
      setInfos([...infos, res.data]);
      setNewInfo({ titre: '', contenu: '', categorie: '' });
      setInfoMsg('Info ajoutée avec succès !');
      setTimeout(() => setInfoMsg(''), 2000);
    } catch { setInfoMsg("Erreur lors de l'ajout."); }
  };

  const supprimerInfo = async (id) => {
    if (!confirm('Supprimer cette info ?')) return;
    try {
      await axiosClient.delete(`/admin/infos-marche/${id}`);
      setInfos(infos.filter(i => i.id !== id));
    } catch { alert('Erreur.'); }
  };

  const etudiants = utilisateurs.filter(u => u.role === 'etudiant').length;
  const entreprises = utilisateurs.filter(u => u.role === 'entreprise').length;
  const admins = utilisateurs.filter(u => u.role === 'admin').length;
  const acceptees = candidatures.filter(c => c.statut === 'acceptee').length;
  const rejetees = candidatures.filter(c => c.statut === 'rejetee').length;
  const enAttente = candidatures.filter(c => c.statut === 'en_attente').length;

  const onglets = [
    { key: 'stats', label: 'Statistiques' },
    { key: 'offres', label: `Offres en attente (${offresEnAttente.length})` },
    { key: 'utilisateurs', label: `Utilisateurs (${utilisateurs.length})` },
    { key: 'candidatures', label: `Candidatures (${candidatures.length})` },
    { key: 'marche', label: 'Marché du travail' },
  ];

  const Bar = ({ label, value, max, color }) => (
    <div style={{ marginBottom: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
        <span style={{ color: '#444', fontWeight: 500 }}>{label}</span>
        <span style={{ fontWeight: 700, color }}>{value}</span>
      </div>
      <div style={{ background: '#f0f0f0', borderRadius: '100px', height: '8px', overflow: 'hidden' }}>
        <div style={{
          width: max > 0 ? `${(value / max) * 100}%` : '0%',
          background: color, height: '100%', borderRadius: '100px',
          transition: 'width 0.6s ease',
        }} />
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Dashboard Admin</h1>
        <p className="page-sub">Gestion de la plateforme EMSI</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', margin: '1.5rem 0', flexWrap: 'wrap' }}>
        {onglets.map(o => (
          <button key={o.key} onClick={() => setOnglet(o.key)}
            style={{
              padding: '8px 16px', borderRadius: '100px', border: '1px solid',
              borderColor: onglet === o.key ? '#1D9E75' : 'var(--border)',
              background: onglet === o.key ? '#E1F5EE' : 'white',
              color: onglet === o.key ? '#0F6E56' : 'var(--text-muted)',
              fontWeight: onglet === o.key ? 600 : 400,
              cursor: 'pointer', fontFamily: 'inherit', fontSize: '13px'
            }}>
            {o.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="offres-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="offre-card" style={{ pointerEvents: 'none' }}>
              <div style={{ height: '18px', width: '60%', borderRadius: '6px', marginBottom: '12px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
              <div style={{ height: '14px', width: '100%', borderRadius: '6px', marginBottom: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
              <div style={{ height: '14px', width: '70%', borderRadius: '6px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
            </div>
          ))}
        </div>
      )}

      {/* STATISTIQUES */}
      {!loading && onglet === 'stats' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            {[
              { label: 'Utilisateurs', value: utilisateurs.length, color: '#1D9E75', bg: '#E1F5EE' },
              { label: 'Offres en attente', value: offresEnAttente.length, color: '#8B6914', bg: '#FFF8E1' },
              { label: 'Candidatures', value: candidatures.length, color: '#1a6b3c', bg: '#e8f5ee' },
              { label: 'Infos marché', value: infos.length, color: '#2563eb', bg: '#eff6ff' },
            ].map((kpi, i) => (
              <div key={i} style={{
                background: kpi.bg, borderRadius: '16px', padding: '20px',
                display: 'flex', flexDirection: 'column', gap: '8px',
              }}>
                <span style={{ fontSize: '28px', fontWeight: 800, color: kpi.color }}>{kpi.value}</span>
                <span style={{ fontSize: '13px', color: kpi.color, fontWeight: 500 }}>{kpi.label}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1.5px solid #eaf0eb' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '20px', color: '#1a1a1a' }}>
                Répartition des utilisateurs
              </h3>
              <Bar label="Étudiants" value={etudiants} max={utilisateurs.length} color="#1D9E75" />
              <Bar label="Entreprises" value={entreprises} max={utilisateurs.length} color="#2563eb" />
              <Bar label="Admins" value={admins} max={utilisateurs.length} color="#8B6914" />
            </div>

            <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1.5px solid #eaf0eb' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '20px', color: '#1a1a1a' }}>
                Statut des candidatures
              </h3>
              <Bar label="En attente" value={enAttente} max={candidatures.length} color="#8B6914" />
              <Bar label="Acceptées" value={acceptees} max={candidatures.length} color="#1D9E75" />
              <Bar label="Rejetées" value={rejetees} max={candidatures.length} color="#A32D2D" />
            </div>
          </div>

          <div style={{
            background: '#fff', borderRadius: '16px', padding: '24px',
            border: '1.5px solid #eaf0eb', marginTop: '16px',
            display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'center',
          }}>
            <div>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Taux d'acceptation</div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#1D9E75' }}>
                {candidatures.length > 0 ? Math.round((acceptees / candidatures.length) * 100) : 0}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Taux de rejet</div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#A32D2D' }}>
                {candidatures.length > 0 ? Math.round((rejetees / candidatures.length) * 100) : 0}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Moy. candidatures/offre</div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#2563eb' }}>
                {offresEnAttente.length > 0 ? (candidatures.length / offresEnAttente.length).toFixed(1) : 0}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OFFRES EN ATTENTE */}
      {!loading && onglet === 'offres' && (
        <div className="offres-grid">
          {offresEnAttente.length === 0 && <div className="empty">Aucune offre en attente.</div>}
          {offresEnAttente.map(o => (
            <div key={o.id} className="offre-card">
              <div className="offre-top">
                <h3 className="offre-titre">{o.titre}</h3>
                <span className={`badge ${o.type}`}>{o.type}</span>
              </div>
              <p className="offre-desc">{o.description}</p>
              <div className="offre-meta">
                <span>{o.localisation}</span>
                {o.date_limite && <span>{o.date_limite}</span>}
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button className="btn-primary"
                  style={{ width: 'auto', padding: '7px 20px', marginTop: 0 }}
                  onClick={() => validerOffre(o.id, 'approuvee')}>
                  Valider
                </button>
                <button
                  style={{
                    fontSize: '12px', padding: '7px 20px', borderRadius: '10px',
                    border: '1px solid #FCCFCF', background: '#FEF0F0',
                    color: '#A32D2D', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
                  }}
                  onClick={() => validerOffre(o.id, 'rejetee')}>
                  Rejeter
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* UTILISATEURS */}
      {!loading && onglet === 'utilisateurs' && (
        <div className="offres-grid">
          {utilisateurs.length === 0 && <div className="empty">Aucun utilisateur.</div>}
          {utilisateurs.map(u => (
            <div key={u.id} className="offre-card">
              <div className="offre-top">
                <div>
                  <h3 className="offre-titre">{u.name}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>{u.email}</p>
                </div>
                <span className="badge stage">{u.role}</span>
              </div>
              <div style={{ marginTop: '8px' }}>
                <span style={{
                  fontSize: '11px', padding: '3px 10px', borderRadius: '100px',
                  background: u.is_blocked ? '#FEF0F0' : '#E1F5EE',
                  color: u.is_blocked ? '#A32D2D' : '#0F6E56',
                  fontWeight: 600,
                }}>
                  {u.is_blocked ? 'Bloqué' : 'Actif'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button onClick={() => bloquerUtilisateur(u.id)}
                  style={{
                    fontSize: '12px', padding: '6px 14px', borderRadius: '10px',
                    border: u.is_blocked ? '1px solid #a8e6c0' : '1px solid #FCC',
                    background: u.is_blocked ? '#E1F5EE' : '#FFF8E1',
                    color: u.is_blocked ? '#0F6E56' : '#8B6914',
                    cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
                  }}>
                  {u.is_blocked ? 'Débloquer' : 'Bloquer'}
                </button>
                <button onClick={() => supprimerUtilisateur(u.id)}
                  style={{
                    fontSize: '12px', padding: '6px 14px', borderRadius: '10px',
                    border: '1px solid #FCCFCF', background: '#FEF0F0',
                    color: '#A32D2D', cursor: 'pointer', fontFamily: 'inherit'
                  }}>
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CANDIDATURES */}
      {!loading && onglet === 'candidatures' && (
        <div className="offres-grid">
          {candidatures.length === 0 && <div className="empty">Aucune candidature.</div>}
          {candidatures.map(c => (
            <div key={c.id} className="offre-card">
              <div className="offre-top">
                <h3 className="offre-titre">{c.offre?.titre || 'Offre supprimée'}</h3>
                <span className="badge stage">{c.statut || 'en_attente'}</span>
              </div>
              <div className="offre-meta">
                <span>{c.etudiant?.name || c.user?.name}</span>
                <span>{new Date(c.created_at).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MARCHÉ */}
      {!loading && onglet === 'marche' && (
        <div>
          <div className="form-card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '1rem' }}>Ajouter une info marché</h3>
            {infoMsg && <div className="alert success">{infoMsg}</div>}
            <form onSubmit={ajouterInfo}>
              <div className="form-row">
                <div className="field">
                  <label>Titre *</label>
                  <input type="text" placeholder="Ex: Tendances IT 2026"
                    value={newInfo.titre}
                    onChange={e => setNewInfo({ ...newInfo, titre: e.target.value })} required />
                </div>
                <div className="field">
                  <label>Catégorie</label>
                  <input type="text" placeholder="Ex: Technologie"
                    value={newInfo.categorie}
                    onChange={e => setNewInfo({ ...newInfo, categorie: e.target.value })} />
                </div>
              </div>
              <div className="field">
                <label>Contenu *</label>
                <textarea rows={3} placeholder="Décrivez l'information..."
                  value={newInfo.contenu}
                  onChange={e => setNewInfo({ ...newInfo, contenu: e.target.value })} required />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary"
                  style={{ width: 'auto', padding: '10px 24px', marginTop: 0 }}>
                  Publier
                </button>
              </div>
            </form>
          </div>

          <div className="offres-grid">
            {infos.length === 0 && <div className="empty">Aucune info marché.</div>}
            {infos.map(info => (
              <div key={info.id} className="offre-card">
                <div className="offre-top">
                  <h3 className="offre-titre">{info.titre}</h3>
                  {info.categorie && <span className="badge stage">{info.categorie}</span>}
                </div>
                <p className="offre-desc">{info.contenu}</p>
                <div style={{ marginTop: '12px' }}>
                  <button onClick={() => supprimerInfo(info.id)}
                    style={{
                      fontSize: '12px', padding: '6px 14px', borderRadius: '10px',
                      border: '1px solid #FCCFCF', background: '#FEF0F0',
                      color: '#A32D2D', cursor: 'pointer', fontFamily: 'inherit'
                    }}>
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}