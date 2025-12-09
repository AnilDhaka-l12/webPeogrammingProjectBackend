const pool = require('../config/database');

const Player = {
    getAll: async () => {
        const [rows] = await pool.query('SELECT * FROM players ORDER BY jersey_number');
        return rows;
    },

    getById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM players WHERE id = ?', [id]);
        return rows[0];
    },

    create: async (player) => {
        const { name, position, jersey_number, bio, image_url } = player;
        const [result] = await pool.query(
            'INSERT INTO players (name, position, jersey_number, bio, image_url) VALUES (?, ?, ?, ?, ?)',
            [name, position, jersey_number, bio, image_url]
        );
        return result.insertId;
    },

    update: async (id, player) => {
        const { name, position, jersey_number, bio, image_url } = player;
        await pool.query(
            'UPDATE players SET name = ?, position = ?, jersey_number = ?, bio = ?, image_url = ? WHERE id = ?',
            [name, position, jersey_number, bio, image_url, id]
        );
    },

    delete: async (id) => {
        await pool.query('DELETE FROM players WHERE id = ?', [id]);
    }
};

module.exports = Player;