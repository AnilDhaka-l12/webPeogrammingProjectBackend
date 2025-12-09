const pool = require('../config/database');

const Gallery = {
    getAll: async () => {
        const [rows] = await pool.query('SELECT * FROM gallery ORDER BY uploaded_at DESC');
        return rows;
    },

    getByCategory: async (category) => {
        const [rows] = await pool.query(
            'SELECT * FROM gallery WHERE category = ? ORDER BY uploaded_at DESC',
            [category]
        );
        return rows;
    },

    create: async (image) => {
        const { title, image_url, category, description } = image;
        const [result] = await pool.query(
            'INSERT INTO gallery (title, image_url, category, description) VALUES (?, ?, ?, ?)',
            [title, image_url, category, description]
        );
        return result.insertId;
    },

    delete: async (id) => {
        await pool.query('DELETE FROM gallery WHERE id = ?', [id]);
    }
};

module.exports = Gallery;