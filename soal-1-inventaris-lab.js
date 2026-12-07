// Data awal
const barangLab = [
    "Keyboard",
    "Mouse",
    "Monitor",
    "Kabel HDMI"
];

// Tahap 1: Menampilkan Data
function tampilkanBarang(daftarBarang) {
    console.log("\nDaftar Barang:");

    if (daftarBarang.length === 0) {
        console.log("Daftar barang kosong");
        return daftarBarang.length;
    }

    for (let i = 0; i < daftarBarang.length; i++) {
        console.log(`${i + 1}. ${daftarBarang[i]}`);
    }

    console.log(`Jumlah Barang: ${daftarBarang.length}`);
    return daftarBarang.length;
}

// Tahap 2: Menambah Data
function tambahBarang(daftarBarang, namaBarang) {
    // Cek string kosong
    if (namaBarang === "") {
        return false;
    }
    // Cek apakah sudah ada
    if (daftarBarang.includes(namaBarang)) {
        return false;
    }
    daftarBarang.push(namaBarang);
    return true;
}

// Tahap 3: Mencari Data
function cariBarang(daftarBarang, namaBarang) {
    const indeks = daftarBarang.indexOf(namaBarang);
    return indeks; // indexOf mengembalikan -1 jika tidak ditemukan
}

// Tahap 4: Menghapus Data
function hapusBarang(daftarBarang, namaBarang) {
    const indeks = daftarBarang.indexOf(namaBarang);
    if (indeks !== -1) {
        daftarBarang.splice(indeks, 1);
        return true;
    }
    return false;
}

// =========== TAHAP 5: INTEGRASI & JALANKAN ===========
console.log("==== INVENTARIS LABORATORIUM ====");

// 1. Tampilkan daftar awal
tampilkanBarang(barangLab);

// 2. Tambahkan Webcam
const tambahWebcam = tambahBarang(barangLab, "Webcam");
console.log("\n[Tambah Barang]");
if (tambahWebcam) {
    console.log("Webcam berhasil ditambahkan.");
} else {
    console.log("Penambahan ditolak.");
}

// 3. Cari Monitor
const posisiMonitor = cariBarang(barangLab, "Monitor");
console.log("\n[Cari Barang]");
if (posisiMonitor !== -1) {
    console.log(`Monitor ditemukan pada indeks ${posisiMonitor}.`);
} else {
    console.log("Monitor tidak ditemukan.");
}

// 4. Hapus Mouse
const hapusMouse = hapusBarang(barangLab, "Mouse");
console.log("\n[Hapus Barang]");
if (hapusMouse) {
    console.log("Mouse berhasil dihapus.");
} else {
    console.log("Penghapusan gagal.");
}

// 5. Tampilkan daftar setelah perubahan
tampilkanBarang(barangLab);


// =========== TAHAP 6: PENGUJIAN ===========
console.log("\n" + "=".repeat(40));
console.log("==== HASIL PENGUJIAN ====");

// Kembalikan data ke keadaan awal untuk pengujian
const ujiLab = ["Keyboard", "Mouse", "Monitor", "Kabel HDMI"];

// Uji 1: Tambah Printer
const uji1 = tambahBarang(ujiLab, "Printer");
console.log(uji1 ? " Printer: Berhasil ditambahkan" : " Printer: Penambahan ditolak");

// Uji 2: Tambah Monitor yang sudah ada
const uji2 = tambahBarang(ujiLab, "Monitor");
console.log(uji2 ? " Monitor: Berhasil ditambahkan" : " Monitor: Penambahan ditolak");

// Uji 3: Tambah string kosong
const uji3 = tambahBarang(ujiLab, "");
console.log(uji3 ? " Berhasil ditambahkan" : " String kosong: Penambahan ditolak");

// Uji 4: Cari Scanner
const uji4 = cariBarang(ujiLab, "Scanner");
console.log(` Scanner: Mengembalikan indeks ${uji4}`);

// Uji 5: Hapus Scanner
const uji5 = hapusBarang(ujiLab, "Scanner");
console.log(uji5 ? " Scanner: Berhasil dihapus" : " Scanner: Penghapusan gagal");

// Uji 6: Tampilkan array kosong
console.log("\nUji Array Kosong:");
tampilkanBarang([]);