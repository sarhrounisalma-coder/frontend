import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '', role: 'etudiant'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.password_confirmation) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    setLoading(true);
    try {
      const res = await axiosClient.post('/inscription', form);
      const token = res.data.token || res.data.access_token;
      login(token, res.data.user);
      navigate('/offres');
    } catch (err) {
      const errors = err.response?.data?.errors;
      setError(errors ? Object.values(errors).flat().join(' ') : err.response?.data?.message || 'Erreur inscription.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><span className="logo-dot" /><span>EMSI Platform</span></div>
        <h1 className="auth-title">Créer un compte</h1>
        <p className="auth-sub">Rejoignez la plateforme EMSI</p>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Nom complet</label>
            <input type="text" name="name" placeholder="Votre nom" value={form.name} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" name="email" placeholder="vous@exemple.com" value={form.email} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Je suis</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="etudiant"> Étudiant EMSI</option>
              <option value="entreprise"> Entreprise partenaire</option>
            </select>
          </div>
          <div className="field">
            <label>Mot de passe</label>
            <input type="password" name="password" placeholder="Minimum 8 caractères" value={form.password} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Confirmer le mot de passe</label>
            <input type="password" name="password_confirmation" placeholder="••••••••" value={form.password_confirmation} onChange={handleChange} required />
          </div>
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? 'Création...' : 'Créer mon compte'}
          </button>
        </form>
        <p className="auth-link">Déjà un compte ? <Link to="/login">Se connecter</Link></p>
      </div>
    </div>
  );
}