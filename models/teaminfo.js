const pool = require('../config/database');

const TeamInfo = {
    get: async () => {
        const [rows] = await pool.query('SELECT * FROM team_info LIMIT 1');
        return rows[0] || {};
    },

    update: async (info) => {
        const { founded_year, mission, email, phone, address } = info;
        const existing = await TeamInfo.get();
        
        if (existing.id) {
            await pool.query(
                'UPDATE team_info SET founded_year = ?, mission = ?, email = ?, phone = ?, address = ? WHERE id = ?',
                [founded_year, mission, email, phone, address, existing.id]
            );
        } else {
            await pool.query(
                'INSERT INTO team_info (founded_year, mission, email, phone, address) VALUES (?, ?, ?, ?, ?)',
                [founded_year, mission, email, phone, address]
            );
        }
    }
};

module.exports = TeamInfo;