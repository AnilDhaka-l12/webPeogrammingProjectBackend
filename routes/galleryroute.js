const express = require('express');
const router = express.Router();
const galleryController = require('../controllers/gallerycontroller');

router.get('/', galleryController.getAllImages);
router.get('/category/:category', galleryController.getImagesByCategory);
router.post('/', galleryController.uploadImage);
router.delete('/:id', galleryController.deleteImage);

module.exports = router;