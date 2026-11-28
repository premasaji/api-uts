const express = require('express');
const router = express.Router();

const produkController = require('../controllers/produkController');

const parseId = require('../middlewares/parseId');
const {
    validateProduk,
    validatePatch
} = require('../middlewares/validateProduk');

// Menampilkan semua produk
router.get('/', produkController.getAll);

// Menampilkan detail produk berdasarkan ID
router.get(
    '/:id',
    parseId,
    produkController.getById
);

// Menambahkan produk
router.post(
    '/',
    validateProduk,
    produkController.create
);

// Mengubah seluruh data produk
router.put(
    '/:id',
    parseId,
    validateProduk,
    produkController.update
);

// menghapus produk secara permanen
router.delete(
    '/:id/permanent',
    parseId, 
    produkController.permanentDelete);

// Menghapus produk dengan soft delete
router.delete(
    '/:id',
    parseId,
    produkController.delete
);

// Mengembalikan produk yang sudah dihapus
router.patch(
    '/:id/restore',
    parseId,
    produkController.restore
);

// Mengubah sebagian data produk
router.patch(
    '/:id',
    parseId,
    validatePatch,
    produkController.patch
);

module.exports = router;
