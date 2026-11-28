
const produkRepository = require('../repositories/produkRepository');

class ProdukController {

    // Menampilkan semua produk aktif
    async getAll(req, res) {
        try {
            const kategoriId = req.query.kategori_id
                ? Number(req.query.kategori_id)
                : null;

            if (
                kategoriId !== null &&
                (!Number.isInteger(kategoriId) || kategoriId < 1)
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'kategori_id harus berupa bilangan bulat positif'
                });
            }

            const produk = await produkRepository.findAll(kategoriId);

            return res.status(200).json({
                success: true,
                count: produk.length,
                data: produk
            });
        } catch (error) {
            console.error(error);

            return res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan pada server'
            });
        }
    }
    
    // Menampilkan detail produk berdasarkan ID
    async getById(req, res, next) {
        try {
            const data = await produkRepository.findById(req.params.id);

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Detail produk berhasil ditampilkan',
                data
            });
        } catch (err) {
            next(err);
        }
    }

    // Menampilkan produk berdasarkan kategori
    async getByKategori(req, res, next) {
        try {
            const data = await produkRepository.findByKategori(
                req.params.kategoriId
            );

            return res.status(200).json({
                success: true,
                message: 'Data produk berdasarkan kategori berhasil ditampilkan',
                data
            });
        } catch (err) {
            next(err);
        }
    }

    // Menambahkan produk
    async create(req, res, next) {
        try {
            const data = await produkRepository.create(req.body);

            return res.status(201).json({
                success: true,
                message: 'Produk berhasil ditambahkan',
                data
            });
        } catch (err) {
            if (err.code === '23505') {
                return res.status(409).json({
                    success: false,
                    message: 'Kode produk sudah digunakan'
                });
            }

            if (err.code === '23503') {
                return res.status(422).json({
                    success: false,
                    message: 'Kategori produk tidak ditemukan'
                });
            }

            next(err);
        }
    }

    // Mengubah seluruh data produk
    async update(req, res, next) {
        try {
            const data = await produkRepository.update(
                req.params.id,
                req.body
            );

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Produk berhasil diperbarui',
                data
            });
        } catch (err) {
            if (err.code === '23505') {
                return res.status(409).json({
                    success: false,
                    message: 'Kode produk sudah digunakan'
                });
            }

            if (err.code === '23503') {
                return res.status(422).json({
                    success: false,
                    message: 'Kategori produk tidak ditemukan'
                });
            }

            next(err);
        }
    }

    // Menghapus produk dengan soft delete
    async delete(req, res, next) {
        try {
            const data = await produkRepository.softDelete(req.params.id);

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan'
                });
            }

            return res.status(204).send();
        } catch (err) {
            next(err);
        }
    }

    // Mengembalikan produk yang sudah dihapus
    async restore(req, res, next) {
        try {
            const data = await produkRepository.restore(req.params.id);

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan atau belum dihapus'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Produk berhasil dikembalikan',
                data
            });
        } catch (err) {
            if (err.code === '23505') {
                return res.status(409).json({
                    success: false,
                    message: 'Kode produk sudah digunakan oleh produk lain'
                });
            }

            next(err);
        }
    }

    // Mengubah sebagian data produk
    async patch(req, res, next) {
        try {
            const data = await produkRepository.patch(
                req.params.id,
                req.body
            );

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Sebagian data produk berhasil diperbarui',
                data
            });
        } catch (err) {
            if (err.code === '23505') {
                return res.status(409).json({
                    success: false,
                    message: 'Kode produk sudah digunakan'
                });
            }

            if (err.code === '23503') {
                return res.status(422).json({
                    success: false,
                    message: 'Kategori produk tidak ditemukan'
                });
            }

            next(err);
        }
    }

    async permanentDelete(req, res) {
        try {
            const produkAktif = await produkRepository.findById(req.params.id);

            if (produkAktif) {
                return res.status(409).json({
                    success: false,
                    message: 'Produk masih aktif, lakukan soft delete terlebih dahulu'
                });
            }

            const produk = await produkRepository.permanentDelete(req.params.id);

            if (!produk) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan'
                });
            }

            return res.status(204).send();

        } catch (error) {
            console.error(error.message);

            return res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan pada server'
            });
        }
    }
}

module.exports = new ProdukController();
