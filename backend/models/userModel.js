const pool = require('../config/db');

const findByEmail = async (email) => {
    const res = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return res.rows[0];
};

const create = async (name, email, passwordHash) => {
    const res = await pool.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *',
        [name, email, passwordHash]
    );
    return res.rows[0];
};

module.exports = {
    findByEmail,
    create,
};
