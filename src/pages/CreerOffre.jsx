import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function CreerOffre() {
  const [form, setForm] = useState({ titre: '', description: '', localisation: '', date_limite: '', type: 'stage' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      await axiosClient.post('/offres', form);
      setSuccess('Offre publiée avec succès !');
      setTimeout(() => navigate('/offres'), 1500);
    } catch (err) {
      const errors = err.response?.data?.errors;
      setError(errors ? Object.values(errors).flat().join(' ') : err.response?.data?.message || 'Erreur publication.');
    } finally { setLoading(false); }
  };

  return (
    <div className="page">
      <button className="back-btn" onClick={() => navigate('/offres')}>← Retour</button>
      <h1 className="page-title">Publier une offre</h1>
      <p className="page-sub">Remplissez les informations de votre offre</p>
      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field"><label>Titre *</label><input type="text" name="titre" placeholder="Ex: Développeur React" value={form.titre} onChange={handleChange} required /></div>
            <div className="field"><label>Type *</label><select name="type" value={form.type} onChange={handleChange}><option value="stage">Stage</option><option value="emploi">Emploi</option></select></div>
          </div>
          <div className="form-row">
            <div className="field"><label>Localisation *</label><input type="text" name="localisation" placeholder="Ex: Casablanca" value={form.localisation} onChange={handleChange} required /></div>
            <div className="field"><label>Date limite</label><input type="date" name="date_limite" value={form.date_limite} onChange={handleChange} /></div>
          </div>
          <div className="field"><label>Description *</label><textarea name="description" rows={5} placeholder="Décrivez le poste..." value={form.description} onChange={handleChange} required /></div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => navigate('/offres')}>Annuler</button>
            <button type="submit" className="btn-primary" style={{width:'auto',padding:'10px 24px',marginTop:0}} disabled={loading}>{loading ? 'Publication...' : "Publier l'offre"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}