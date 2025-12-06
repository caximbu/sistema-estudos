import { useNavigate } from 'react-router-dom';
import './NotFoundPage.css';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div className="not-found-container">
            <h1 className="not-found-title">404</h1>
            <p className="not-found-message">Parece que você se perdeu nos estudos...</p>
            <button onClick={() => navigate('/')} className="btn-ghost">
                Voltar para o Início
            </button>
        </div>
    );
};

export default NotFoundPage;
