import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-container">
            <div className="landing-content">
                <img src="/logo.png" alt="Logo" className="hero-logo" />
                <h1>Domine seus Estudos 🚀</h1>
                <p>
                    A plataforma completa para organizar revisões, cronometrar horas
                    e acompanhar sua evolução.
                </p>

                <button onClick={() => navigate('/login')} className="btn-cta">
                    Acessar Plataforma
                </button>

                <div className="features-grid" style={{ marginTop: '50px' }}>
                    <div className="feature-card">
                        <span>⏱️</span>
                        <h3>Cronômetro Inteligente</h3>
                    </div>
                    <div className="feature-card">
                        <span>📊</span>
                        <h3>Métricas de Desempenho</h3>
                    </div>
                    <div className="feature-card">
                        <span>📅</span>
                        <h3>Histórico Completo</h3>
                    </div>
                </div>
            </div>

            <footer style={{ marginTop: 'auto', paddingTop: '40px', opacity: 0.8, fontSize: '0.9rem' }}>
                Desenvolvido para o Projeto Web 2025
            </footer>
        </div>
    );
};

export default LandingPage;
