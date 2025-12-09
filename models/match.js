const pool = require('../config/database');

const Match = {
    getAll: async () => {
        const [rows] = await pool.query('SELECT * FROM matches ORDER BY date DESC');
        return rows;
    },

    getUpcoming: async () => {
        const [rows] = await pool.query(
            'SELECT * FROM matches WHERE date >= CURDATE() ORDER BY date ASC'
        );
        return rows;
    },

    getPast: async () => {
        const [rows] = await pool.query(
            'SELECT * FROM matches WHERE date < CURDATE() ORDER BY date DESC'
        );
        return rows;
    },

    create: async (match) => {
        const { opponent, date, venue, score, result: matchResult, tournament } = match;
        const [queryResult] = await pool.query(
            'INSERT INTO matches (opponent, date, venue, score, result, tournament) VALUES (?, ?, ?, ?, ?, ?)',
            [opponent, date, venue, score, matchResult, tournament]
        );
        return queryResult.insertId;
    }
};

module.exports = Match;