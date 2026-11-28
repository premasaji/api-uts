
const express = require('express');

const router = express.Router();

// Mengambil Controller dan Middleware
const kategoriController = require('../controllers/kategoriController');
const produkController = require('../controllers/produkController');

const parseId = require('../middlewares/parseId');
const validateKategori = require('../middlewares/validateKategori');

// Menampilkan semua kategori
router.get('/', kategoriController.getAll);

// Menampilkan kategori berdasarkan ID
router.get('/:id', parseId, kategoriController.getById);

// Menampilkan produk berdasarkan kategori
router.get('/:id/produk', parseId, (req, res, next) => {
    req.params.kategoriId = req.params.id;
    produkController.getByKategori(req, res, next);
});

// Menambahkan kategori
router.post('/', validateKategori, kategoriController.create);

// Menghapus kategori secara permanen
router.delete('/:id', parseId, kategoriController.delete);

module.exports = router;
