import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

export default function Profil() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({
    name: '', filiere: '', annee_etude: '', bio: '', competences: '',
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [cvMsg, setCvMsg] = useState('');

  useEffect(() => {
    axiosClient.get('/profil')
      .then(res => {
        const u = res.data;
        setUser(u);
        setForm({
          name: u.name || '',
          filiere: u.etudiant?.filiere || '',
          annee_etude: u.etudiant?.annee_etude || '',
          bio: u.etudiant?.bio || '',
          competences: u.etudiant?.competences || '',
        });
        if (u.etudiant?.photo) {
          setPhotoPreview('http://localhost:8000/storage/' + u.etudiant.photo);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (photo) formData.append('photo', photo);
      formData.append('_method', 'POST');

      const res = await axiosClient.post('/profil', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setUser(res.data.user);
      setMsg('Profil mis à jour avec succès !');
      setTimeout(() => setMsg(''), 3000);
    } catch {
      setMsg('Erreur lors de la mise à jour.');
    } finally {
      setSaving(false);
    }
  };

  const handleCvUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('cv', file);
      formData.append('_method', 'POST');
      const res = await axiosClient.post('/profil', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setUser(res.data.user);
      setCvMsg('CV importé avec succès !');
      setTimeout(() => setCvMsg(''), 3000);
    } catch {
      setCvMsg('Erreur lors de l\'importation du CV.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCv = async (type) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce CV ?')) return;
    try {
      const res = await axiosClient.delete(`/delete-cv?type=${type}`);
      setUser(res.data.user);
      setCvMsg(res.data.message);
      setTimeout(() => setCvMsg(''), 3000);
    } catch {
      setCvMsg('Erreur lors de la suppression.');
    }
  };

  const competencesList = form.competences
    ? form.competences.split(',').map(c => c.trim()).filter(Boolean)
    : [];

  if (loading) return <div className="page"><div className="loading">Chargement...</div></div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Mon profil</h1>
          <p className="page-sub">Complétez votre profil pour attirer les entreprises</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'start' }}>

        {/* Carte profil gauche */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1.5px solid #eaf0eb', textAlign: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '16px' }}>
            <div style={{
              width: '100px', height: '100px', borderRadius: '50%',
              background: '#E1F5EE', display: 'flex', alignItems: 'center',
              justifyContent: 'center', overflow: 'hidden',
              margin: '0 auto',
            }}>
              {photoPreview
                ? <img src={photoPreview} alt="photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <span style={{ fontSize: '40px', color: '#1D9E75', fontWeight: 700 }}>
                    {form.name?.charAt(0)?.toUpperCase() || 'E'}
                  </span>
              }
            </div>
            <label style={{
              position: 'absolute', bottom: '0', right: '0',
              background: '#1D9E75', color: '#fff', borderRadius: '50%',
              width: '28px', height: '28px', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', fontSize: '16px', fontWeight: 700,
            }}>
              +
              <input type="file" accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />
            </label>
          </div>

          <h3 style={{ fontWeight: 700, fontSize: '16px', marginBottom: '4px' }}>{user?.name}</h3>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '12px' }}>{user?.email}</p>

          {form.filiere && (
            <span style={{
              fontSize: '12px', padding: '4px 12px', borderRadius: '100px',
              background: '#E1F5EE', color: '#0F6E56', fontWeight: 600,
              display: 'inline-block', marginBottom: '8px',
            }}>
              {form.filiere}
            </span>
          )}

          {form.annee_etude && (
            <p style={{ fontSize: '13px', color: '#666' }}>{form.annee_etude}</p>
          )}

          {form.bio && (
            <p style={{ fontSize: '13px', color: '#444', marginTop: '12px', lineHeight: 1.6, fontStyle: 'italic' }}>
              "{form.bio}"
            </p>
          )}

          {competencesList.length > 0 && (
            <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
              {competencesList.map((c, i) => (
                <span key={i} style={{
                  fontSize: '11px', padding: '3px 10px', borderRadius: '100px',
                  background: '#f0f9f5', color: '#1a6b3c', border: '1px solid #a8e6c0',
                  fontWeight: 500,
                }}>
                  {c}
                </span>
              ))}
            </div>
          )}

          {/* SECTION CV */}
          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #eee', textAlign: 'left' }}>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '12px', color: '#333' }}>Documents</h4>
            
            {cvMsg && <div style={{ fontSize: '12px', color: '#1D9E75', marginBottom: '8px', fontWeight: 600 }}>{cvMsg}</div>}

            {/* CV Plateforme (Généré) */}
            <div style={{ marginBottom: '16px', padding: '12px', borderRadius: '10px', background: '#f8faf9', border: '1px solid #e0e6e3' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: 600 }}>CV Plateforme EMSI</span>
                {user?.etudiant?.cv_json ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      onClick={() => window.location.href = '/cv-builder'}
                      style={{ background: 'none', border: 'none', color: '#1D9E75', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline' }}>
                      Modifier
                    </button>
                    <button 
                      onClick={() => handleDeleteCv('generated')}
                      style={{ background: 'none', border: 'none', color: '#ff4d4f', fontSize: '12px', cursor: 'pointer' }}>
                      Supprimer
                    </button>
                  </div>
                ) : (
                  <span style={{ fontSize: '11px', color: '#888' }}>Non généré</span>
                )}
              </div>
              {!user?.etudiant?.cv_json && (
                <button 
                  onClick={() => window.location.href = '/cv-builder'}
                  style={{ marginTop: '8px', width: '100%', padding: '6px', fontSize: '12px', borderRadius: '6px', border: '1px dashed #1D9E75', color: '#1D9E75', background: 'transparent', cursor: 'pointer' }}>
                  + Générer mon CV
                </button>
              )}
            </div>

            {/* CV Personnel (Importé) */}
            <div style={{ padding: '12px', borderRadius: '10px', background: '#f8faf9', border: '1px solid #e0e6e3' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: 600 }}>CV Personnel (PDF)</span>
                {user?.etudiant?.cv_path ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <a 
                      href={`http://localhost:8000/storage/${user.etudiant.cv_path}`}
                      target="_blank" rel="noreferrer"
                      style={{ color: '#1D9E75', fontSize: '12px', textDecoration: 'underline' }}>
                      Voir
                    </a>
                    <button 
                      onClick={() => handleDeleteCv('uploaded')}
                      style={{ background: 'none', border: 'none', color: '#ff4d4f', fontSize: '12px', cursor: 'pointer' }}>
                      Supprimer
                    </button>
                  </div>
                ) : (
                  <span style={{ fontSize: '11px', color: '#888' }}>Aucun fichier</span>
                )}
              </div>
              <label style={{ 
                marginTop: '8px', display: 'block', padding: '6px', fontSize: '12px', textAlign: 'center',
                borderRadius: '6px', border: '1px dashed #666', color: '#666', background: 'transparent', cursor: 'pointer' 
              }}>
                {user?.etudiant?.cv_path ? 'Remplacer le fichier' : '+ Importer mon propre CV'}
                <input type="file" accept=".pdf" onChange={handleCvUpload} style={{ display: 'none' }} />
              </label>
            </div>
          </div>
        </div>

        {/* Formulaire droite */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1.5px solid #eaf0eb' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '20px' }}>Modifier mon profil</h3>

          {msg && (
            <div className={`alert ${msg.includes('succès') ? 'success' : 'error'}`} style={{ marginBottom: '16px' }}>
              {msg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label>Nom complet</label>
                <input type="text" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Votre nom" />
              </div>
              <div className="field">
                <label>Filière</label>
                <input type="text" value={form.filiere}
                  onChange={e => setForm({ ...form, filiere: e.target.value })}
                  placeholder="Ex: Ingénierie Informatique" />
              </div>
            </div>

            <div className="field">
              <label>Année d'études</label>
              <select value={form.annee_etude}
                onChange={e => setForm({ ...form, annee_etude: e.target.value })}>
                <option value="">Sélectionner</option>
                <option value="1ère année">1ère année</option>
                <option value="2ème année">2ème année</option>
                <option value="3ème année">3ème année</option>
                <option value="4ème année">4ème année</option>
                <option value="5ème année">5ème année</option>
              </select>
            </div>

            <div className="field">
              <label>Bio</label>
              <textarea rows={3} value={form.bio}
                onChange={e => setForm({ ...form, bio: e.target.value })}
                placeholder="Parlez de vous en quelques phrases..." />
            </div>

            <div className="field">
              <label>Compétences <span style={{ fontSize: '11px', color: '#aaa' }}>(séparées par des virgules)</span></label>
              <input type="text" value={form.competences}
                onChange={e => setForm({ ...form, competences: e.target.value })}
                placeholder="Ex: React, Laravel, Python, SQL" />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary"
                style={{ width: 'auto', padding: '10px 28px', marginTop: 0 }}
                disabled={saving}>
                {saving ? 'Enregistrement...' : 'Sauvegarder'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
