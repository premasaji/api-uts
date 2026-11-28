# REST API Manajemen Kategori dan Produk

REST API sederhana untuk mengelola kategori dan produk menggunakan Node.js, Express.js, dan PostgreSQL.

## Teknologi

- Node.js
- Express.js
- PostgreSQL
- Package `pg`
- Package `dotenv`
- Postman

## Struktur Folder

```text
api-uts/
├── dokumentasi/
│   └── UTS Pemrograman API.postman_collection.json
├── sql/
│   ├── schema.sql
│   └── seed.sql
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── kategoriController.js
│   │   └── produkController.js
│   ├── middlewares/
│   │   ├── parseId.js
│   │   ├── validateKategori.js
│   │   └── validateProduk.js
│   ├── repositories/
│   │   ├── kategoriRepository.js
│   │   └── produkRepository.js
│   ├── routes/
│   │   ├── kategoriRoutes.js
│   │   └── produkRoutes.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Persyaratan

- Node.js
- npm
- PostgreSQL
- Postman (opsional)

## Instalasi

Masuk ke folder proyek dan pasang dependency:

```bash
cd "E:\SEMESTER 5\Pemrog-API\api-uts"
npm install
```

## Konfigurasi Database

Salin `.env.example` menjadi `.env`, lalu sesuaikan nilainya:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=
DB_NAME=db_uts
PORT=3000
```

`PORT` bersifat opsional karena server menggunakan port `3000` apabila variabel tersebut tidak diatur.

## Membuat Database dan Data Awal

1. Buat database PostgreSQL bernama `db_uts`.
2. Jalankan `schema.sql` untuk membuat tabel.
3. Jalankan `seed.sql` untuk memasukkan data contoh.

Contoh melalui terminal:

```bash
psql -U postgres -d db_uts -f sql/schema.sql
psql -U postgres -d db_uts -f sql/seed.sql
```

## Menjalankan Server

```bash
npm start
node src/server.js
```

Server berjalan pada:

```text
http://localhost:3000
```

## Koleksi Postman

Import file berikut ke Postman:

```text
dokumentasi/UTS Pemrograman API.postman_collection.json
```

## Endpoint API

### Kategori

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/api/kategori` | Menampilkan semua kategori |
| `GET` | `/api/kategori/:id` | Menampilkan kategori berdasarkan ID |
| `GET` | `/api/kategori/:id/produk` | Menampilkan produk aktif berdasarkan kategori |
| `POST` | `/api/kategori` | Menambahkan kategori |
| `DELETE` | `/api/kategori/:id` | Menghapus kategori |

Contoh body `POST /api/kategori`:

```json
{
  "nama_kategori": "Elektronik",
  "deskripsi": "Peralatan elektronik"
}
```

Aturan kategori:

- `nama_kategori` wajib diisi dan maksimal 50 karakter.
- `nama_kategori` harus unik.
- Kategori tidak dapat dihapus apabila masih digunakan oleh produk.

### Produk

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/api/produk` | Menampilkan semua produk aktif |
| `GET` | `/api/produk/:id` | Menampilkan detail produk aktif berdasarkan ID |
| `POST` | `/api/produk` | Menambahkan produk |
| `PUT` | `/api/produk/:id` | Mengubah seluruh data produk |
| `PATCH` | `/api/produk/:id` | Mengubah sebagian data produk |
| `DELETE` | `/api/produk/:id` | Soft delete produk |
| `PATCH` | `/api/produk/:id/restore` | Mengembalikan produk yang sudah di-soft-delete |

Contoh body `POST /api/produk`:

```json
{
  "kategori_id": 1,
  "kode_produk": "BRG006",
  "nama_produk": "Keyboard Logitech",
  "harga": 250000,
  "stok": 15
}
```

Contoh body `PUT /api/produk/:id`:

```json
{
  "kategori_id": 1,
  "kode_produk": "BRG006",
  "nama_produk": "Keyboard Logitech Mechanical",
  "harga": 350000,
  "stok": 25
}
```

Contoh body `PATCH /api/produk/:id`:

```json
{
  "harga": 225000,
  "stok": 12
}
```

Aturan produk:

- `kategori_id` harus berupa bilangan bulat positif.
- `kode_produk` wajib diisi dan maksimal 20 karakter.
- `kode_produk` harus unik.
- `nama_produk` wajib diisi dan maksimal 100 karakter.
- `harga` harus berupa bilangan bulat lebih dari 0.
- `stok` harus berupa bilangan bulat minimal 0.
- Produk dengan `deleted_at` tidak akan tampil pada endpoint produk aktif.

## Contoh Respons

Respons berhasil:

```json
{
  "success": true,
  "message": "Produk berhasil ditambahkan",
  "data": {}
}
```

Respons gagal:

```json
{
  "success": false,
  "message": "Penjelasan error"
}
```

Endpoint delete mengembalikan status `204 No Content` jika berhasil.
