import { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle, HeadingLevel, convertInchesToTwip, LevelFormat, NumberFormat } from "docx";
import * as fs from "fs";
import * as path from "path";

const outputPath = path.resolve("../UTS-GENAP/SOAL-UJIAN.docx");

function tr(text, opts = {}) {
  return new TextRun({ text, bold: opts.bold ?? false, size: opts.size ?? 24, font: opts.font ?? "Times New Roman" });
}

function blankLine() {
  return new Paragraph({ spacing: { after: 0 }, children: [] });
}

function separator() {
  return new Paragraph({
    spacing: { before: 200, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, space: 1 } },
    children: [],
  });
}

// --- Soal Pilihan Ganda ---
const mcqs = [
  { q: "Simbol matematika yang digunakan untuk melakukan operasi perkalian di Google Sheets adalah...", opts: ["x", "*", "/", "^", "+"] },
  { q: "Manakah dari berikut ini yang merupakan format formula yang BENAR di Google Sheets?", opts: ["A1 + B1", "SUM(A1:B1)", "=A1+B1", "EQUALS(A1+B1)", "#A1+B1"] },
  { q: "Fungsi dari tanda ^ (caret) dalam formula Google Sheets adalah untuk...", opts: ["Perkalian", "Pembagian", "Perpangkatan (Eksponen)", "Akar kuadrat", "Persentase"] },
  { q: "Jika sel A1 berisi angka 10 dan sel B1 berisi angka 5, berapakah hasil dari formula =A1-B1?", opts: ["15", "50", "2", "5", "Error"] },
  { q: "Simbol yang digunakan untuk operasi pembagian di Google Sheets adalah...", opts: [":", "\\", "/", "%", "div"] },
  { q: 'Apa yang terjadi jika kita mengetik 10+10 di dalam sel tanpa diawali tanda sama dengan (=)?', opts: ["Akan muncul hasil 20", "Akan muncul error #VALUE!", "Sel akan kosong", 'Akan dianggap sebagai teks biasa "10+10"', "Google Sheets akan otomatis menambahkan tanda ="] },
  { q: "Dalam Google Sheets, referensi sel seperti A5 disebut...", opts: ["Formula", "Function", "Cell Address", "Syntax", "Operator"] },
  { q: "Mengapa lebih disarankan menggunakan Cell Reference (contoh: =A1+A2) daripada angka langsung (contoh: =5+10) dalam formula?", opts: ["Agar formula terlihat lebih rumit", "Agar hasil otomatis terupdate jika data di sel A1 atau A2 berubah", "Karena Google Sheets tidak bisa menghitung angka langsung", "Agar formula tidak bisa dicopy", "Agar ukuran file lebih kecil"] },
  { q: "Urutan operasi matematika yang benar dalam Google Sheets dikenal dengan istilah...", opts: ["KABATAKU", "PEMDAS", "SAMDEP", "QUERIES", "ALGORITMA"] },
  { q: "Berdasarkan aturan PEMDAS, operasi manakah yang akan dihitung paling pertama?", opts: ["Perkalian", "Penjumlahan", "Tanda Kurung (Parentheses)", "Pangkat (Exponents)", "Pembagian"] },
  { q: "Berapakah hasil dari formula =5+2*3?", opts: ["21", "10", "11", "13", "16"] },
  { q: "Berapakah hasil dari formula =(5+2)*3?", opts: ["21", "11", "10", "13", "16"] },
  { q: "Jika formula =A1^2 digunakan, dan A1 bernilai 4, berapakah hasilnya?", opts: ["8", "6", "16", "2", "4"] },
  { q: "Dalam formula =10-4/2, langkah perhitungan mana yang dilakukan Google Sheets terlebih dahulu?", opts: ["10 dikurang 4", "4 dibagi 2", "10 dibagi 2", "Hasilnya 3", "Dihitung bersamaan"] },
  { q: 'Manakah formula yang benar untuk menghitung: "Isi sel B2 ditambah isi sel C2, lalu hasilnya dibagi 2"?', opts: ["=B2+C2/2", "=B2+(C2/2)", "=(B2+C2)/2", "=/2(B2+C2)", "=B2+C2:2"] },
  { q: "Jika kita ingin menghitung rata-rata dari A1, A2, dan A3 secara manual (tanpa fungsi AVERAGE), formula manakah yang BENAR?", opts: ["=A1+A2+A3/3", "=(A1+A2+A3)/3", "=A1+A2+A3*3", "=SUM(A1+A3)/3", "=A1,A2,A3/3"] },
  { q: "Operator manakah yang memiliki prioritas setara dengan Perkalian (*)?", opts: ["Penjumlahan (+)", "Pengurangan (-)", "Pangkat (^)", "Pembagian (/)", "Tanda Kurung ()"] },
  { q: "Apa hasil dari formula =2^3-2?", opts: ["4", "6", "2", "8", "0"] },
  { q: "Manakah di bawah ini yang merupakan contoh Complex Formula?", opts: ["=A1+A2", "=SUM(A1:A10)", "=500", "=(A1+B1)*C1", "=A1"] },
  { q: "Jika sel B2 berisi harga barang (10000) dan C2 berisi jumlah barang (2), formula untuk menghitung total harga adalah...", opts: ["=B2+C2", "=B2/C2", "=B2^C2", "=B2-C2", "=B2*C2"] },
  { q: "Dalam rumus =A1+B1*C1, bagian mana yang akan dihitung terakhir?", opts: ["Perkalian B1*C1", "Penjumlahan dengan A1", "Pengambilan nilai A1", "Semua dihitung bersamaan", "Tergantung nilai selnya"] },
  { q: "Untuk membatalkan perubahan terakhir saat membuat formula, shortcut keyboard yang umum digunakan adalah...", opts: ["Ctrl+C", "Ctrl+V", "Ctrl+Z", "Ctrl+S", "Ctrl+P"] },
  { q: "Saat mengedit sel yang berisi formula, Google Sheets biasanya membantu kita dengan cara...", opts: ["Memberi warna pada sel-sel yang direferensikan dalam rumus", "Menghapus rumus otomatis", "Menyembunyikan angka sebenarnya", "Mengunci sel agar tidak bisa diedit", "Membuka kalkulator"] },
  { q: "Jika hasil perhitungan formula menunjukkan ######, itu biasanya berarti...", opts: ["Rumus salah", "Data tidak ditemukan", "Kolom kurang lebar untuk menampilkan angka", "Terjadi pembagian dengan nol", "Komputer error"] },
  { q: "Manakah penulisan rumus yang SALAH?", opts: ["=A1+B2", "=SUM(A1:B2)", "=A1+", "=(A1-B2)*C3", "=A1/B2"] },
];

const essays = [
  "Jelaskan urutan operasi matematika (PEMDAS) yang digunakan oleh Google Sheets! Mengapa penting untuk memahami urutan ini saat membuat formula kompleks? Berikan contoh perhitungan sederhana yang menunjukkan perbedaan hasil jika urutannya salah.",
  'Seorang siswa ingin menghitung total belanja untuk kegiatan kelas. Ia memiliki data sebagai berikut di Google Sheets:\n   - Sel A2: Nama Barang ("Buku Tulis")\n   - Sel B2: Harga Satuan (5000)\n   - Sel C2: Jumlah Barang (10)\nBuatlah formula yang tepat untuk menghitung total harga di sel D2! Jelaskan mengapa kita sebaiknya menggunakan referensi sel (B2, C2) daripada menulis angka 5000 dan 10 langsung di dalam rumus.',
  "Analisislah rumus berikut: =5+2*3^2.\nUraikan langkah demi langkah bagaimana Google Sheets akan menghitung rumus tersebut hingga mendapatkan hasil akhirnya. Sebutkan aturan PEMDAS yang berlaku di setiap langkahnya.",
  "Kamu diminta menghitung rata-rata nilai ujian harian. Nilai-nilai tersebut ada di sel A1, A2, A3, dan A4.\nJika seorang temanmu menulis rumus =A1+A2+A3+A4/4, apakah hasilnya akan benar untuk mencari rata-rata? Jelaskan alasannya dan tuliskan perbaikan rumus yang benar jika rumus tersebut salah.",
  "Apa perbedaan mendasar antara Formula Sederhana (Simple Formula) dan Formula Kompleks (Complex Formula)? Berikan masing-masing 1 contoh rumus yang kamu buat sendiri (bebas) untuk menjelaskannya.",
];

const labels = ["A", "B", "C", "D", "E"];
const children = [];

// ==================== HEADER ====================
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [tr("UJIAN TENGAH SEMESTER (UTS) GENAP", { bold: true, size: 32 })] }));
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [tr("MATA PELAJARAN: BERPIKIR KOMPUTASIONAL DAN GOOGLE SHEETS", { bold: true })] }));
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [tr("KELAS: 10 SMA", { bold: true })] }));
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [tr("TAHUN AJARAN: 2024/2025", { bold: true })] }));
children.push(blankLine());
children.push(separator());

// ==================== PETUNJUK ====================
children.push(new Paragraph({ spacing: { after: 80 }, children: [tr("PETUNJUK UMUM:", { bold: true })] }));
children.push(new Paragraph({ numbering: { reference: "petunjuk-list", level: 0 }, spacing: { after: 40 }, children: [tr("Periksa dan bacalah soal-soal sebelum menjawab")] }));
children.push(new Paragraph({ numbering: { reference: "petunjuk-list", level: 0 }, spacing: { after: 40 }, children: [tr("Jawablah soal pilihan ganda dengan menghitamkan bulatan pada lembar jawaban")] }));
children.push(new Paragraph({ numbering: { reference: "petunjuk-list", level: 0 }, spacing: { after: 40 }, children: [tr("Jawablah soal essay pada lembar jawaban yang tersedia")] }));
children.push(new Paragraph({ numbering: { reference: "petunjuk-list", level: 0 }, spacing: { after: 40 }, children: [tr("Periksa kembali pekerjaan Anda sebelum dikumpulkan")] }));
children.push(blankLine());
children.push(separator());

// ==================== PILIHAN GANDA HEADING ====================
children.push(new Paragraph({
  heading: HeadingLevel.HEADING_1,
  alignment: AlignmentType.CENTER,
  spacing: { after: 80 },
  children: [tr("SOAL PILIHAN GANDA", { bold: true, size: 28 })]
}));
children.push(new Paragraph({ spacing: { after: 120 }, children: [tr("Pilihlah jawaban yang paling benar dengan menghitamkan bulatan A, B, C, D, atau E!", { bold: true })] }));
children.push(blankLine());

// MCQ questions using native Word numbering
for (let i = 0; i < mcqs.length; i++) {
  children.push(new Paragraph({
    numbering: { reference: "mcq-list", level: 0 },
    spacing: { after: 60 },
    children: [tr(mcqs[i].q)]
  }));
  // Options A-E using native Word lettered list
  for (let j = 0; j < mcqs[i].opts.length; j++) {
    children.push(new Paragraph({
      numbering: { reference: "option-list", level: 0 },
      spacing: { after: 20 },
      children: [tr(mcqs[i].opts[j])]
    }));
  }
  children.push(blankLine());
}

children.push(separator());

// ==================== ESSAY HEADING ====================
children.push(new Paragraph({
  heading: HeadingLevel.HEADING_1,
  alignment: AlignmentType.CENTER,
  spacing: { after: 80 },
  children: [tr("SOAL ESSAY", { bold: true, size: 28 })]
}));
children.push(new Paragraph({ spacing: { after: 120 }, children: [tr("Jawablah pertanyaan berikut dengan jelas dan lengkap!", { bold: true })] }));
children.push(blankLine());

// Essay questions using native Word numbering
for (let i = 0; i < essays.length; i++) {
  const textLines = essays[i].split("\n");
  // First line with number
  children.push(new Paragraph({
    numbering: { reference: "essay-list", level: 0 },
    spacing: { after: 60 },
    children: [tr(textLines[0])]
  }));
  // Continuation lines (sub-points)
  for (let l = 1; l < textLines.length; l++) {
    children.push(new Paragraph({
      indent: { left: convertInchesToTwip(0.5) },
      spacing: { after: 40 },
      children: [tr(textLines[l].trim())]
    }));
  }
  children.push(blankLine());
}

children.push(separator());
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 400 }, children: [tr("SELAMAT MENGERJAKAN!", { bold: true, size: 32 })] }));
children.push(blankLine());

// ==================== BUILD DOC ====================
const doc = new Document({
  numbering: {
    config: [
      {
        reference: "petunjuk-list",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.START,
          style: { paragraph: { indent: { left: convertInchesToTwip(0.4), hanging: convertInchesToTwip(0.4) } }, run: { font: "Times New Roman", size: 24 } },
        }],
      },
      {
        reference: "mcq-list",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.START,
          style: { paragraph: { indent: { left: convertInchesToTwip(0.4), hanging: convertInchesToTwip(0.4) } }, run: { font: "Times New Roman", size: 24 } },
        }],
      },
      {
        reference: "option-list",
        levels: [{
          level: 0,
          format: LevelFormat.UPPER_LETTER,
          text: "%1.",
          alignment: AlignmentType.START,
          style: { paragraph: { indent: { left: convertInchesToTwip(0.8), hanging: convertInchesToTwip(0.4) } }, run: { font: "Times New Roman", size: 24 } },
        }],
      },
      {
        reference: "essay-list",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.START,
          style: { paragraph: { indent: { left: convertInchesToTwip(0.4), hanging: convertInchesToTwip(0.4) } }, run: { font: "Times New Roman", size: 24 } },
        }],
      },
    ],
  },
  sections: [{
    properties: {
      page: {
        margin: { top: convertInchesToTwip(1), right: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1) },
      },
    },
    children,
  }],
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(outputPath, buffer);
console.log("DOCX berhasil dibuat di:", outputPath);
