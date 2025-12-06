import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './RegisterPage.css';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', { name, email, password });
            alert('Conta criada com sucesso!');
            navigate('/login');
        } catch (error) {
            console.error(error);
            // Tenta pegar a mensagem de erro do backend ou usa uma genérica
            const errorMessage = error.response?.data?.message || 'Erro ao criar conta. Tente novamente.';
            alert(errorMessage);
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <img src="/logo.png" alt="Logo" className="register-logo" />
                <h2>Crie sua Conta</h2>
                <form onSubmit={handleSubmit} className="register-form">
                    <input
                        type="text"
                        placeholder="Nome Completo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="E-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-register">
                        Cadastrar
                    </button>
                </form>

                <div className="link-footer" onClick={() => navigate('/login')}>
                    Já tem uma conta? Faça Login
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
