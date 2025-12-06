const pool = require('../config/db');

// Criar nova sessão de estudo
const createStudy = async (req, res) => {
    const { subject, topic, duration_minutes, questions_solved, difficulty_level, study_method, notes, study_date } = req.body;
    const user_id = req.user.id;

    try {
        const result = await pool.query(
            `INSERT INTO study_sessions 
            (user_id, subject, topic, duration_minutes, questions_solved, difficulty_level, study_method, notes, study_date) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
            RETURNING *`,
            [user_id, subject, topic, duration_minutes, questions_solved, difficulty_level, study_method, notes, study_date]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao criar sessão de estudo', error: error.message });
    }
};

// Listar sessões do usuário
const getStudies = async (req, res) => {
    const user_id = req.user.id; // Pegando do token decodificado

    try {
        const result = await pool.query(
            'SELECT * FROM study_sessions WHERE user_id = $1 ORDER BY study_date DESC',
            [user_id]
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar sessões', error: error.message });
    }
};

module.exports = {
    createStudy,
    getStudies
};
