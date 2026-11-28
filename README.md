# REST API Manajemen Kategori dan Produk

REST API sederhana untuk mengelola data kategori dan produk menggunakan Node.js, Express.js, dan PostgreSQL. API ini dibuat untuk memenuhi tugas UTS Pemrograman API.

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
- Postman (opsional untuk pengujian API)

## Instalasi

Masuk ke folder proyek dan pasang dependency:

```bash
cd "E:\SEMESTER 5\Pemrog-API\api-uts"
npm install
```

## Konfigurasi Database

Salin file `.env.example` menjadi `.env`, kemudian sesuaikan konfigurasi database:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=
DB_NAME=db_uts
PORT=3000
```

Sesuaikan `DB_PASSWORD` dengan password PostgreSQL yang digunakan.

Variabel `PORT` bersifat opsional. Jika tidak diatur, server akan menggunakan port `3000`.

## Membuat Database dan Data Awal

1. Buat database PostgreSQL dengan nama `db_uts`.
2. Jalankan file `schema.sql` untuk membuat tabel.
3. Jalankan file `seed.sql` untuk memasukkan data contoh.

Contoh menjalankan melalui terminal:

```bash
psql -U postgres -d db_uts -f sql/schema.sql
psql -U postgres -d db_uts -f sql/seed.sql
```

## Menjalankan Server

Jalankan server menggunakan perintah:

```bash
npm start
```

Atau secara langsung:

```bash
node src/server.js
```

Server berjalan pada alamat:

```text
http://localhost:3000
```

## Koleksi Postman

Untuk melakukan pengujian API, import file berikut ke Postman:

```text
dokumentasi/UTS Pemrograman API.postman_collection.json
```

Koleksi tersebut digunakan untuk menguji endpoint kategori dan produk.

## Endpoint API

### 1. Kategori

| Method | Endpoint | Deskripsi |
|---|---|---|
| GET | `/api/kategori` | Menampilkan semua kategori |
| GET | `/api/kategori/:id` | Menampilkan kategori berdasarkan ID |
| GET | `/api/kategori/:id/produk` | Menampilkan produk aktif berdasarkan kategori |
| POST | `/api/kategori` | Menambahkan kategori baru |
| DELETE | `/api/kategori/:id` | Menghapus kategori |

Contoh body `POST /api/kategori`:

```json
{
  "nama_kategori": "Elektronik",
  "deskripsi": "Peralatan elektronik"
}
```

Aturan kategori:

- `nama_kategori` wajib diisi.
- `nama_kategori` maksimal 50 karakter.
- Nama kategori harus unik.
- Kategori tidak dapat dihapus apabila masih digunakan oleh produk.

### 2. Produk

| Method | Endpoint | Deskripsi |
|---|---|---|
| GET | `/api/produk` | Menampilkan semua produk aktif |
| GET | `/api/produk?kategori_id=1` | Menampilkan produk aktif berdasarkan kategori |
| GET | `/api/produk/:id` | Menampilkan detail produk aktif berdasarkan ID |
| POST | `/api/produk` | Menambahkan produk baru |
| PUT | `/api/produk/:id` | Mengubah seluruh data produk |
| PATCH | `/api/produk/:id` | Mengubah sebagian data produk |
| DELETE | `/api/produk/:id` | Melakukan soft delete produk |
| PATCH | `/api/produk/:id/restore` | Mengembalikan produk yang sudah di-soft-delete |
| DELETE | `/api/produk/:id/permanent` | Menghapus produk secara permanen |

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

#### Filter Produk Berdasarkan Kategori

Endpoint:

```http
GET /api/produk?kategori_id=1
```

Keterangan:

- Parameter `kategori_id` digunakan untuk memfilter produk berdasarkan kategori.
- Produk yang ditampilkan hanya produk yang masih aktif.
- Jika parameter tidak diberikan, semua produk aktif akan ditampilkan.
- Jika kategori tidak memiliki produk, API mengembalikan data kosong.

#### Soft Delete dan Restore

Soft delete merupakan proses menghapus data tanpa benar-benar menghilangkan baris dari tabel database.

Endpoint soft delete:

```http
DELETE /api/produk/:id
```

Endpoint restore:

```http
PATCH /api/produk/:id/restore
```

Ketentuan:

1. Soft delete hanya mengubah nilai `deleted_at` menjadi waktu saat penghapusan menggunakan `NOW()`. Data produk tetap tersimpan di tabel `produk`.
2. Produk dianggap aktif apabila `deleted_at IS NULL`.
3. Filter produk aktif diterapkan pada GET daftar produk, GET berdasarkan ID, GET produk berdasarkan kategori, PUT, PATCH, dan DELETE soft delete.
4. Jika produk yang sama di-soft-delete untuk kedua kalinya, API mengembalikan `404 Not Found`.
5. Restore mengubah nilai `deleted_at` menjadi `NULL`, tetapi hanya berlaku untuk produk yang sedang dalam kondisi soft delete.
6. Produk yang masih aktif atau tidak ditemukan tidak dapat di-restore dan menghasilkan `404 Not Found`.

**Dampak Soft Delete terhadap Kategori**

Produk yang sudah di-soft-delete tetap tersimpan di tabel `produk` dan masih memiliki hubungan dengan kategori melalui `kategori_id`. Oleh karena itu, kategori yang masih digunakan oleh produk tersebut tetap tidak dapat dihapus secara permanen. API mengembalikan `409 Conflict` apabila kategori masih memiliki produk, termasuk produk yang sudah di-soft-delete.

**Dampak Soft Delete terhadap Kode Produk**

Nilai `kode_produk` dari produk yang sudah di-soft-delete tetap tersimpan di database dan masih mengikuti aturan UNIQUE. Artinya, kode produk tersebut tidak dapat digunakan kembali untuk produk baru selama baris lama masih ada di database. Keputusan ini digunakan untuk menjaga keunikan kode produk dan mencegah penggunaan kode yang sama.



#### Permanent Delete

Endpoint:

```http
DELETE /api/produk/:id/permanent
```

Keterangan:

- Menghapus produk secara permanen dari tabel `produk`.
- Hanya dapat dilakukan pada produk yang sudah di-soft-delete.
- Produk yang masih aktif akan menghasilkan status `409 Conflict`.
- Produk yang berhasil dihapus secara permanen akan menghasilkan status `204 No Content`.
- Produk yang tidak ditemukan akan menghasilkan status `404 Not Found`.

### 3. Aturan Validasi Produk

- `kategori_id` harus berupa bilangan bulat positif.
- `kode_produk` wajib diisi dan maksimal 20 karakter.
- `kode_produk` harus unik.
- `nama_produk` wajib diisi dan maksimal 100 karakter.
- `harga` harus berupa bilangan bulat lebih dari 0.
- `stok` harus berupa bilangan bulat minimal 0.
- Produk yang sudah di-soft-delete tidak ditampilkan pada endpoint produk aktif.

## Status Respons API

| Status | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil ditambahkan |
| 204 | Data berhasil dihapus tanpa isi respons |
| 400 | Format request atau validasi data tidak sesuai |
| 404 | Data atau endpoint tidak ditemukan |
| 409 | Terjadi konflik, misalnya data duplikat atau produk masih aktif saat permanent delete |
| 422 | Data tidak dapat diproses, misalnya kategori yang digunakan tidak tersedia |
| 500 | Terjadi kesalahan pada server |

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

Endpoint yang berhasil melakukan penghapusan akan mengembalikan status `204 No Content` tanpa isi respons.