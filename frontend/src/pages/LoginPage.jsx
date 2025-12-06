import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './LoginPage.css';

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        } catch (error) {
            alert('Erro no login! Verifique email e senha.');
            console.error(error);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <img src="/logo.png" alt="Logo" className="login-logo" />
                <h2>Login do Estudante</h2>
                <form onSubmit={handleSubmit} className="login-form">
                    <input
                        type="email"
                        placeholder="Seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Sua senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-login">
                        Entrar
                    </button>
                </form>

                <div style={{ marginTop: '15px', fontSize: '0.9rem', color: '#666', cursor: 'pointer', textAlign: 'center' }} onClick={() => navigate('/register')}>
                    Não tem conta? <span style={{ color: '#28a745', fontWeight: 'bold' }}>Cadastre-se</span>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;