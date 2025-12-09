const pool = require('../config/database');

const Contact = {
    getAll: async () => {
        const [rows] = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
        return rows;
    },

    getUnread: async () => {
        const [rows] = await pool.query(
            'SELECT * FROM contact_messages WHERE is_read = FALSE ORDER BY created_at DESC'
        );
        return rows;
    },

    create: async (message) => {
        const { name, email, message: msg } = message;
        const [result] = await pool.query(
            'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
            [name, email, msg]
        );
        return result.insertId;
    },

    markAsRead: async (id) => {
        await pool.query('UPDATE contact_messages SET is_read = TRUE WHERE id = ?', [id]);
    }
};

module.exports = Contact;