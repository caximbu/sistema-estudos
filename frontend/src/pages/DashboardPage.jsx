import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import './DashboardPage.css';

const DashboardPage = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [studies, setStudies] = useState([]);

    // Estado do formulário
    const [form, setForm] = useState({
        subject: '',
        topic: '',
        duration_minutes: '',
        questions_solved: 0,
        difficulty_level: 'Medio',
        study_method: 'Leitura',
        notes: '',
        study_date: new Date().toISOString().split('T')[0]
    });

    const fetchStudies = async () => {
        try {
            const response = await api.get('/studies');
            setStudies(response.data);
        } catch (error) {
            console.error("Erro ao buscar estudos", error);
        }
    };

    useEffect(() => {
        fetchStudies();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/studies', form);
            fetchStudies();
            // Limpa campos principais
            setForm({ ...form, subject: '', topic: '', duration_minutes: '', questions_solved: 0, notes: '' });
        } catch (error) {
            alert('Erro ao salvar registro.');
            console.error(error);
        }
    };

    // Cálculos para cards
    const totalMinutes = studies.reduce((acc, curr) => acc + (parseInt(curr.duration_minutes) || 0), 0);
    const totalHours = (totalMinutes / 60).toFixed(1);
    const totalQuestions = studies.reduce((acc, curr) => acc + (parseInt(curr.questions_solved) || 0), 0);

    // Dificuldade mais frequente (Simples moda)
    const difficulties = studies.map(s => s.difficulty_level);
    const difficultyMode = difficulties.sort((a, b) =>
        difficulties.filter(v => v === a).length - difficulties.filter(v => v === b).length
    ).pop() || 'N/A';

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div className="header-left">
                    {/* Se tiver a logo, ela fica aqui */}
                    <img src="/logo.png" alt="Logo" style={{ width: '40px', marginRight: '10px' }} />
                    <h2>Olá, {user?.name}!</h2>
                </div>

                <div className="header-right" style={{ display: 'flex', gap: '10px' }}>
                    {/* O BOTÃO NOVO AQUI 👇 */}
                    <button
                        onClick={() => navigate('/performance')}
                        style={{
                            background: '#667eea',
                            color: 'white',
                            border: 'none',
                            padding: '10px 15px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        Ver Análise 📈
                    </button>

                    <button
                        onClick={logout}
                        style={{
                            background: '#ff4d4d',
                            color: 'white',
                            border: 'none',
                            padding: '10px 15px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        Sair
                    </button>
                </div>
            </header>

            <div className="summary-grid">
                <div className="summary-card">
                    <h3>⏳ Tempo Total</h3>
                    <p>{totalHours}h</p>
                </div>
                <div className="summary-card">
                    <h3>✅ Questões</h3>
                    <p>{totalQuestions}</p>
                </div>
                <div className="summary-card">
                    <h3>📊 Foco (Dificuldade)</h3>
                    <p>{difficultyMode}</p>
                </div>
            </div >

            {/* Conteúdo Principal */}
            < div className="main-content" >

                {/* Coluna Esquerda: Formulário */}
                < div className="form-section" >
                    <h3>Registrar Estudo</h3>
                    <form onSubmit={handleSubmit} className="study-form">
                        <input
                            placeholder="Matéria (ex: Português)"
                            required
                            value={form.subject}
                            onChange={e => setForm({ ...form, subject: e.target.value })}
                        />
                        <input
                            placeholder="Tópico (ex: Crase)"
                            required
                            value={form.topic}
                            onChange={e => setForm({ ...form, topic: e.target.value })}
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <input
                                type="number"
                                placeholder="Minutos"
                                required
                                value={form.duration_minutes}
                                onChange={e => setForm({ ...form, duration_minutes: e.target.value })}
                            />
                            <input
                                type="number"
                                placeholder="Questões"
                                value={form.questions_solved}
                                onChange={e => setForm({ ...form, questions_solved: e.target.value })}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <select value={form.difficulty_level} onChange={e => setForm({ ...form, difficulty_level: e.target.value })}>
                                <option value="Facil">Fácil</option>
                                <option value="Medio">Médio</option>
                                <option value="Dificil">Difícil</option>
                            </select>
                            <select value={form.study_method} onChange={e => setForm({ ...form, study_method: e.target.value })}>
                                <option value="Leitura">Leitura / PDF</option>
                                <option value="Video">Vídeo Aula</option>
                                <option value="Exercicios">Questões</option>
                                <option value="Revisao">Revisão</option>
                            </select>
                        </div>

                        <input
                            type="date"
                            required
                            value={form.study_date}
                            onChange={e => setForm({ ...form, study_date: e.target.value })}
                        />

                        <textarea
                            placeholder="Observações / Anotações..."
                            rows="3"
                            value={form.notes}
                            onChange={e => setForm({ ...form, notes: e.target.value })}
                        />

                        <button type="submit" className="btn-save">Salvar</button>
                    </form>
                </div >

                {/* Coluna Direita: Lista */}
                < div className="list-section" >
                    <h3 className="list-header">Histórico Recente</h3>

                    {/* Wrapper com scroll */}
                    <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                        {studies.length === 0 ? <p style={{ textAlign: 'center', color: '#888' }}>Nenhum registro.</p> : (
                            <table className="studies-table">
                                <thead style={{ position: 'sticky', top: 0, background: 'white' }}>
                                    <tr>
                                        <th>Data</th>
                                        <th>Matéria</th>
                                        <th>Resumo</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {studies.map((study) => (
                                        <tr key={study.id}>
                                            <td style={{ minWidth: '80px' }}>{new Date(study.study_date).toLocaleDateString()}</td>
                                            <td>
                                                <div style={{ fontWeight: 'bold' }}>{study.subject}</div>
                                                <small style={{ color: '#666' }}>{study.topic}</small>
                                            </td>
                                            <td>
                                                <div>⏱️ {study.duration_minutes}m</div>
                                                {study.questions_solved > 0 &&
                                                    <div style={{ color: 'green', fontSize: '0.85em' }}>✅ {study.questions_solved} qts</div>
                                                }
                                                <span className={`tag-difficulty tag-${study.difficulty_level}`} style={{ fontSize: '0.7em', marginTop: '4px', display: 'inline-block' }}>
                                                    {study.difficulty_level}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div >

            </div >
        </div >
    );
};

export default DashboardPage;