import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './PerformancePage.css';

const PerformancePage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    // Estado inicial zerado para evitar erros de undefined
    const [metrics, setMetrics] = useState({
        totalHours: "0.0",
        totalQuestions: 0,
        favoriteSubject: 'Ainda não há dados',
        efficiency: "0.0",
        subjectDistribution: []
    });

    useEffect(() => {
        // Busca os dados assim que a tela abre
        async function loadData() {
            try {
                const response = await api.get('/studies');
                console.log("Dados recebidos do banco:", response.data); // Para Debug
                calculateMetrics(response.data);
            } catch (error) {
                console.error("Erro ao carregar dados", error);
                alert("Não foi possível carregar seu histórico.");
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    const calculateMetrics = (studies) => {
        if (!studies || studies.length === 0) {
            setLoading(false);
            return; // Se não tiver estudos, mantém tudo zerado e para.
        }

        // 1. CÁLCULO DOS TOTAIS (Convertendo para Number para garantir)
        const totalMinutes = studies.reduce((acc, item) => {
            return acc + Number(item.duration_minutes || 0);
        }, 0);

        const totalQuestions = studies.reduce((acc, item) => {
            return acc + Number(item.questions_solved || 0);
        }, 0);

        const totalHours = (totalMinutes / 60).toFixed(1); // Ex: 12.5

        // 2. AGRUPAMENTO POR MATÉRIA
        const subjectsMap = {};

        studies.forEach(study => {
            const subjectName = study.subject || 'Outros';
            const duration = Number(study.duration_minutes || 0);

            if (!subjectsMap[subjectName]) {
                subjectsMap[subjectName] = 0;
            }
            subjectsMap[subjectName] += duration;
        });

        // Transforma o Mapa em uma Lista Ordenada
        const subjectDistribution = Object.keys(subjectsMap)
            .map(subject => ({
                name: subject,
                minutes: subjectsMap[subject],
                // Evita divisão por zero
                percentage: totalMinutes > 0 ? ((subjectsMap[subject] / totalMinutes) * 100).toFixed(1) : 0
            }))
            .sort((a, b) => b.minutes - a.minutes); // Ordena do maior para o menor

        // 3. DEFINE A MATÉRIA FAVORITA E EFICIÊNCIA
        const favoriteSubject = subjectDistribution.length > 0 ? subjectDistribution[0].name : 'Nenhuma';

        // Questões por Hora (evita divisão por zero)
        const efficiency = totalHours > 0.1 ? (totalQuestions / totalHours).toFixed(1) : "0.0";

        // 4. SALVA NO ESTADO PARA O REACT EXIBIR
        setMetrics({
            totalHours,
            totalQuestions,
            favoriteSubject,
            efficiency,
            subjectDistribution
        });
    };

    return (
        <div className="performance-container">
            <div className="performance-header">
                <h2>Desempenho Detalhado 📊</h2>
                <button onClick={() => navigate('/dashboard')} className="btn-back">
                    ← Voltar
                </button>
            </div>

            {loading ? (
                <p style={{ color: 'white', textAlign: 'center' }}>Calculando métricas...</p>
            ) : (
                <>
                    {/* CARDS DO TOPO */}
                    <div className="kpi-grid">
                        <div className="kpi-card">
                            <h3>Total Horas</h3>
                            <p>{metrics.totalHours}h</p>
                        </div>
                        <div className="kpi-card">
                            <h3>Questões</h3>
                            <p>{metrics.totalQuestions}</p>
                        </div>
                        <div className="kpi-card">
                            <h3>Eficiência</h3>
                            <p>{metrics.efficiency} <small>qts/h</small></p>
                        </div>
                        <div className="kpi-card">
                            <h3>Foco</h3>
                            <p style={{ fontSize: '1.2rem' }}>{metrics.favoriteSubject}</p>
                        </div>
                    </div>

                    {/* GRÁFICOS DE BARRAS */}
                    <div className="charts-section">
                        <h3 style={{ marginBottom: '20px', color: '#444' }}>Tempo por Matéria</h3>

                        {metrics.subjectDistribution.length === 0 ? (
                            <p style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
                                Nenhum estudo registrado ainda. Volte ao Dashboard e cadastre suas revisões!
                            </p>
                        ) : (
                            metrics.subjectDistribution.map((item) => (
                                <div key={item.name} className="chart-item">
                                    <div className="chart-label">
                                        <span>{item.name}</span>
                                        <span>{item.percentage}% ({item.minutes} min)</span>
                                    </div>
                                    <div className="progress-bar-bg">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${item.percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default PerformancePage;