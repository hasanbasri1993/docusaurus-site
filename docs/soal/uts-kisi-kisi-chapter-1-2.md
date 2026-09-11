---
sidebar_position: 2
---

# Kisi-Kisi Materi — Chapter 1 & Chapter 2

Ringkasan materi yang harus dikuasai sebelum mengerjakan evaluasi.

---

## A. Berpikir Komputasional (Chapter 1)

### 1. Pengertian

**Berpikir komputasional** adalah cara atau konsep mengatasi masalah dan mencari solusinya dengan memanfaatkan teknologi ilmu komputer. Melaluinya seseorang mampu mengamati masalah, memecahkan masalah, sampai mengembangkan solusinya.

Poin penting:

- Merupakan hasil **adaptasi dari cara kerja komputer**.
- **Tidak harus selalu menggunakan komputer** — ini anggapan keliru yang sering muncul.
- Penerapannya tidak mudah, butuh usaha lebih dan pembiasaan.
- Dapat dipelajari siapa saja dan sebaiknya dilatih sejak dini.

### 2. Karakteristik

1. Mendasar tetapi bukan menghafal — memahami kemampuan dan konsep dengan baik.
2. Menyesuaikan dengan konsep, bukan berdasarkan pemrograman.
3. Mengutamakan ide atau gagasan, bukan benda.
4. Saling melengkapi antara teknik dan matematis.
5. Memiliki kemampuan mengoperasikan komputer dengan baik.
6. Dapat digunakan dari mana saja dan kapan saja saat diperlukan.
7. Menerapkan **cara manusia berpikir**, bukan cara berpikir komputer.
8. Bersifat menantang dari sudut pandang intelektual.

### 3. Manfaat

1. Memudahkan pemecahan masalah besar dan kompleks secara efektif dan efisien, sehingga masalah kompleks menjadi sederhana.
2. Melatih otak berpikir terstruktur, matematis, kreatif, dan logis.
3. Memudahkan pengamatan masalah dan penemuan solusi — makin banyak solusi, makin efisien penyelesaiannya.

> Manfaatnya mempermudah proses berpikir, **bukan** menghilangkan proses berpikir.

### 4. Empat Teknik Pendekatan

| Teknik | Inti | Contoh |
|---|---|---|
| **Dekomposisi** | Memecah masalah kompleks menjadi bagian-bagian kecil yang lebih mudah diselesaikan | Rencana produk keripik kentang dipecah jadi pertanyaan: produk seperti apa, rasa apa, bahan apa, kemasan apa, cara produksi, target pasar, strategi pemasaran |
| **Pengenalan Pola** | Mencari keteraturan dari permasalahan. Pola bisa berupa perilaku, bentuk, suara, warna, kecepatan, arah gerak, pertambahan, dll. | Barisan 2–6–10–14–18 berpola tambah 4, sehingga angka berikutnya 22 |
| **Abstraksi** | Memilah data yang relevan dan mengabaikan data yang tidak relevan, agar menemukan pola yang berujung pada solusi. Kuncinya fokus pada topik | Dari banyak data survei, hanya kolom yang menjawab tujuan yang dipakai |
| **Algoritma** | Merencanakan langkah instruksi tertentu yang berurutan untuk memecahkan masalah | Ditulis dengan *flowchart* dan *pseudocode* |

**Cara membedakan cepat:**

- Menghasilkan daftar sub-masalah → dekomposisi
- Menemukan keteraturan/urutan berulang → pengenalan pola
- Membuang data tak perlu → abstraksi
- Menyusun langkah bernomor yang bisa diikuti orang lain → algoritma

### 5. Jenis Pola pada Barisan Bilangan

Pola sebuah barisan tidak selalu berupa penambahan tetap. Urutan pemeriksaan yang dianjurkan:

1. **Selisih tetap** — kurangkan tiap suku dengan suku sebelumnya. Bila hasilnya sama, itulah aturannya. Contoh: 2, 6, 10, 14 (selisih 4).
2. **Selisih berubah teratur** — bila selisihnya sendiri membentuk pola, misalnya selisih 2, 4, 6, 8.
3. **Pola perkalian** — bandingkan tiap suku dengan suku sebelumnya yang dikalikan bilangan tetap, lalu perhatikan apakah ada sisa penambahan yang tetap (misalnya pola "kali 2 lalu tambah 1").
4. **Pembanding bilangan istimewa** — bandingkan tiap suku dengan deret pangkat dua (2, 4, 8, 16, 32) atau bilangan kuadrat (1, 4, 9, 16), lalu amati selisihnya.

Setelah aturan ditemukan, **tuliskan aturannya dalam kalimat** lalu terapkan berulang untuk mendapatkan suku berikutnya.

### 6. Langkah Umum Penyelesaian Masalah

1. Pahami tujuan atau pertanyaan yang harus dijawab.
2. Pecah masalah menjadi bagian kecil (dekomposisi).
3. Pilih data atau informasi yang relevan, abaikan sisanya (abstraksi).
4. Cari keteraturan yang dapat mempercepat pengerjaan (pengenalan pola).
5. Susun langkah penyelesaian yang berurutan dan jelas (algoritma).
6. Periksa kembali hasilnya terhadap tujuan awal.

---

## B. Google Sheets (Chapter 2)

### 1. Pengenalan

Google Sheets adalah aplikasi **spreadsheet (pengolah angka) berbasis web**, serupa Microsoft Excel. Dipakai untuk menyimpan, mengatur, mengedit, dan menganalisis berbagai jenis informasi — anggaran, rencana kegiatan, faktur, dan lainnya.

**Membuat spreadsheet baru:** dari Google Drive → klik **New** → pilih **Google Sheets** → klik judul *Untitled spreadsheet* di bagian atas untuk mengganti nama → tekan Enter.

**Tidak ada tombol Save.** Google Drive memakai **autosave**, perubahan tersimpan otomatis dan langsung.

### 2. Komponen Antarmuka

| Komponen | Fungsi |
|---|---|
| Spreadsheet Title | Nama file, default *Untitled Spreadsheet*, klik untuk ganti nama |
| Toolbar Menu | Menu untuk mengedit dan memodifikasi spreadsheet |
| Saved Changes Notification | Pemberitahuan bahwa perubahan sudah tersimpan |
| Collaboration Options | Berbagi spreadsheet dan memberi komentar |
| **Formula Bar** | Memasukkan dan mengedit data, fungsi, serta rumus untuk sel tertentu |
| Shortcut Toolbar | Tombol cepat format data: ukuran font, perataan teks, warna teks |
| Column | Kumpulan sel vertikal, ditandai **huruf** |
| Row | Kumpulan sel horizontal, ditandai **angka** |
| Cell | Persegi tempat data, perpotongan baris dan kolom |
| Sheets Toolbar | Berpindah antar-sheet, tanda **+** menambah sheet baru |

### 3. Dasar Sel

- **Sel (cell)** = perpotongan sebuah baris dan sebuah kolom.
- **Alamat sel** dibentuk dari huruf kolom + angka baris. Sel di kolom C baris 10 beralamat **C10**.
- **Cell range** = kumpulan sel, ditulis dengan alamat sel pertama dan terakhir dipisah **titik dua (:)**. Contoh: A1, A2, A3, A4, A5 ditulis **A1:A5**.

**Menghitung jumlah sel dalam range:**

```
jumlah baris  = (baris akhir − baris awal) + 1
jumlah kolom  = (kolom akhir − kolom awal) + 1
total sel     = jumlah baris × jumlah kolom
```

Contoh A2:A8 → (8−2)+1 = 7 baris × 1 kolom = **7 sel**.

### 4. Isi Sel

Setiap sel dapat memuat:

- **Teks** — huruf, angka, tanggal.
- **Atribut format** — mengubah tampilan data, misalnya 0.15 ditampilkan sebagai 15%, atau warna latar sel.
- **Rumus dan fungsi** — menghitung nilai sel. Contoh `=SUM(B2:B8)` menjumlahkan nilai seluruh sel pada range B2 sampai B8 dan menampilkan totalnya.

Setiap rumus selalu diawali tanda **sama dengan (=)**. Fungsi dasar yang perlu dikenali:

| Fungsi | Kegunaan | Contoh penulisan |
|---|---|---|
| `SUM` | Menjumlahkan seluruh nilai dalam range | `=SUM(D2:D31)` |
| `AVERAGE` | Menghitung nilai rata-rata dalam range | `=AVERAGE(D2:D31)` |
| `MAX` / `MIN` | Mencari nilai tertinggi / terendah | `=MAX(D2:D31)` |
| `COUNT` | Menghitung banyaknya sel berisi angka | `=COUNT(D2:D31)` |

Untuk membandingkan data dengan nilai rata-rata, hitung dulu rata-ratanya pada satu sel, baru bandingkan setiap nilai terhadap sel tersebut.

### 5. Operasi Dasar Sel

| Operasi | Cara |
|---|---|
| Memilih sel | Klik sel, muncul kotak biru. Bisa juga pakai tombol panah |
| Memilih range | Klik dan seret sampai seluruh sel yang diinginkan tersorot |
| Memasukkan isi | Pilih sel → ketik isi → tekan Enter. Bisa juga lewat formula bar |
| Menghapus isi | Pilih sel → tekan **Delete** atau **Backspace** |
| Copy–paste | **Ctrl+C** lalu **Ctrl+V** (Mac: Command+C / Command+V) — **menggandakan** isi sel |
| Cut–paste | **Ctrl+X** lalu **Ctrl+V** — **memindahkan** isi sel. Isi tetap di tempat asal sampai ditempelkan |
| Paste Special | **Edit → Paste Special** — menempel hanya sebagian isi sel, misalnya nilainya saja tanpa format |
| Drag and drop | Pilih sel → arahkan kursor ke tepi kotak biru sampai jadi ikon tangan → seret ke lokasi tujuan → lepas |

### 6. Fill Handle

Kotak kecil di **sudut kanan bawah** sel terpilih. Saat kursor diarahkan ke sana, kursor berubah jadi **tanda plus/silang hitam**. Klik dan seret untuk menyalin isi ke sel lain pada baris atau kolom yang sama.

**Melanjutkan seri:** jika isi baris/kolom berurutan — angka (1, 2, 3), nama hari (Senin, Selasa, Rabu), atau tanggal — fill handle akan **menebak isi berikutnya** dan melanjutkan serinya secara otomatis.

Keunggulan dibanding mengetik manual: jauh lebih cepat, mengurangi salah ketik, dan hasilnya konsisten.

---

## C. Titik Rawan Kesalahan

- Mengira berpikir komputasional wajib memakai komputer.
- Tertukar antara **dekomposisi** (memecah masalah) dan **abstraksi** (memilih data relevan).
- Tertukar arah **cut–paste** (memindahkan) dan **copy–paste** (menggandakan).
- Lupa menghitung batas awal saat menghitung jumlah sel dalam sebuah range.
- Menulis range dengan tanda hubung atau titik koma, padahal pemisahnya titik dua (`:`).
- Mengira fill handle hanya bisa menyalin isi yang sama persis, padahal juga melanjutkan seri.

---

:::info Sumber Materi
Disusun dari materi **Chapter 1: Berpikir Komputasional SMA** dan **Chapter 2: Getting Started with Google Sheets** (diadaptasi dari [LearnFree.org](https://www.learnfree.org/)).
:::
