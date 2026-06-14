import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Login.module.css';

export default function Login() {
  const [email, setEmail]       = useState('admin@salesbi.ma');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading]   = useState(false);
  const [showPwd, setShowPwd]   = useState(false);
  const { login }               = useAuth();
  const navigate                = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const ok = await login(email, password);
    if (ok) navigate('/dashboard');
    setLoading(false);
  };

  return (
    <div className={styles.page}>
      {/* Background decorations */}
      <div className={styles.blob1} />
      <div className={styles.blob2} />

      <div className={styles.card}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>📊</span>
          <div>
            <div className={styles.logoText}>SalesBI</div>
            <div className={styles.logoSub}>Tableau de bord décisionnel</div>
          </div>
        </div>

        <h1 className={styles.heading}>Connexion</h1>
        <p className={styles.subheading}>Accédez à votre tableau de bord BI</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Adresse e-mail</label>
            <input
              type="email"
              className={styles.input}
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="email@entreprise.ma"
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Mot de passe</label>
            <div className={styles.pwdWrap}>
              <input
                type={showPwd ? 'text' : 'password'}
                className={styles.input}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPwd(v => !v)}>
                {showPwd ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? (
              <span className={styles.spinner} />
            ) : (
              'Se connecter →'
            )}
          </button>
        </form>

        <div className={styles.hint}>
          <strong>Démo :</strong> email: admin@salesbi.ma / mdp: admin123
        </div>

        <div className={styles.footer}>
          ISMONTIC Tanger — Projet de fin d'études 2024
        </div>
      </div>
    </div>
  );
}
