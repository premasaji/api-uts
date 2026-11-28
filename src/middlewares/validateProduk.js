
function validateProduk(req, res, next) {
    const data = req.body;

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return res.status(400).json({
            success: false,
            message: 'Data produk harus berupa object'
        });
    }

    const {
        kategori_id,
        kode_produk,
        nama_produk,
        harga,
        stok
    } = data;

    // Validasi kategori_id
    if (
        kategori_id === undefined ||
        kategori_id === null ||
        kategori_id === '' ||
        !Number.isInteger(Number(kategori_id)) ||
        Number(kategori_id) < 1
    ) {
        return res.status(400).json({
            success: false,
            message: 'Kategori produk harus berupa ID bilangan bulat positif'
        });
    }

    // Validasi kode_produk
    if (
        typeof kode_produk !== 'string' ||
        kode_produk.trim() === '' ||
        kode_produk.trim().length > 20
    ) {
        return res.status(400).json({
            success: false,
            message: 'Kode produk wajib diisi dan maksimal 20 karakter'
        });
    }

    // Validasi nama_produk
    if (
        typeof nama_produk !== 'string' ||
        nama_produk.trim() === '' ||
        nama_produk.trim().length > 100
    ) {
        return res.status(400).json({
            success: false,
            message: 'Nama produk wajib diisi dan maksimal 100 karakter'
        });
    }

    // Validasi harga
    if (
        harga === undefined ||
        harga === null ||
        harga === '' ||
        !Number.isInteger(Number(harga)) ||
        Number(harga) <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: 'Harga harus berupa bilangan bulat lebih dari 0'
        });
    }

    // Validasi stok
    if (
        stok === undefined ||
        stok === null ||
        stok === '' ||
        !Number.isInteger(Number(stok)) ||
        Number(stok) < 0
    ) {
        return res.status(400).json({
            success: false,
            message: 'Stok harus berupa bilangan bulat minimal 0'
        });
    }

    next();
}


// Validasi untuk PATCH
function validatePatch(req, res, next) {
    const data = req.body;

    if (
        !data ||
        typeof data !== 'object' ||
        Array.isArray(data) ||
        Object.keys(data).length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: 'Data PATCH tidak boleh kosong'
        });
    }

    const allowedFields = [
        'kategori_id',
        'kode_produk',
        'nama_produk',
        'harga',
        'stok'
    ];

    const fields = Object.keys(data);

    // Memeriksa field yang tidak diizinkan
    if (fields.some(field => !allowedFields.includes(field))) {
        return res.status(400).json({
            success: false,
            message: 'Terdapat field yang tidak diizinkan'
        });
    }

    // Validasi kategori_id jika dikirim
    if (
        Object.hasOwn(data, 'kategori_id') &&
        (
            data.kategori_id === null ||
            data.kategori_id === '' ||
            !Number.isInteger(Number(data.kategori_id)) ||
            Number(data.kategori_id) < 1
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'Kategori produk harus berupa ID bilangan bulat positif'
        });
    }

    // Validasi kode_produk jika dikirim
    if (
        Object.hasOwn(data, 'kode_produk') &&
        (
            typeof data.kode_produk !== 'string' ||
            data.kode_produk.trim() === '' ||
            data.kode_produk.trim().length > 20
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'Kode produk wajib diisi dan maksimal 20 karakter'
        });
    }

    // Validasi nama_produk jika dikirim
    if (
        Object.hasOwn(data, 'nama_produk') &&
        (
            typeof data.nama_produk !== 'string' ||
            data.nama_produk.trim() === '' ||
            data.nama_produk.trim().length > 100
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'Nama produk wajib diisi dan maksimal 100 karakter'
        });
    }

    // Validasi harga jika dikirim
    if (
        Object.hasOwn(data, 'harga') &&
        (
            data.harga === null ||
            data.harga === '' ||
            !Number.isInteger(Number(data.harga)) ||
            Number(data.harga) <= 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'Harga harus berupa bilangan bulat lebih dari 0'
        });
    }

    // Validasi stok jika dikirim
    if (
        Object.hasOwn(data, 'stok') &&
        (
            data.stok === null ||
            data.stok === '' ||
            !Number.isInteger(Number(data.stok)) ||
            Number(data.stok) < 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'Stok harus berupa bilangan bulat minimal 0'
        });
    }

    next();
}

module.exports = {
    validateProduk,
    validatePatch
};
