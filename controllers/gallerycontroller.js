const Gallery = require('../models/gallery');

exports.getAllImages = async (req, res) => {
    try {
        const images = await Gallery.getAll();
        res.json(images);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getImagesByCategory = async (req, res) => {
    try {
        const images = await Gallery.getByCategory(req.params.category);
        res.json(images);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.uploadImage = async (req, res) => {
    try {
        const id = await Gallery.create(req.body);
        res.status(201).json({ id, ...req.body });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteImage = async (req, res) => {
    try {
        await Gallery.delete(req.params.id);
        res.json({ message: 'Image deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};