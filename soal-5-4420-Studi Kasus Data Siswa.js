
const namaSiswa = [
    "Andi",
    "Budi",
    "Citra",
    "Dewi",
    "Eko"
];

const nilaiSiswa = [80, 75, 90, 85, 70];

// 1. Menampilkan jumlah siswa
console.log("Jumlah siswa:", namaSiswa.length);

// 2. Nama dan nilai siswa pertama
console.log("Siswa pertama:", namaSiswa[0]);
console.log("Nilai siswa pertama:", nilaiSiswa[0]);

// 3. Nama dan nilai siswa terakhir
console.log("Siswa terakhir:", namaSiswa[namaSiswa.length - 1]);
console.log("Nilai siswa terakhir:", nilaiSiswa[nilaiSiswa.length - 1]);

// 4. Mengubah nilai Budi dari 75 menjadi 88
nilaiSiswa[1] = 88;

// 5. Mengubah nilai Eko dari 70 menjadi 82
nilaiSiswa[4] = 82;

// 6. Menampilkan nama dan nilai siswa ketiga
console.log("Siswa ketiga:", namaSiswa[2]);
console.log("Nilai siswa ketiga:", nilaiSiswa[2]);

// 7. Menampilkan seluruh isi Array setelah pembaruan
console.log("Seluruh nama siswa:", namaSiswa);
console.log("Seluruh nilai siswa:", nilaiSiswa);

// Tantangan tambahan: memeriksa indeks
const indeks = 5;

if (indeks < namaSiswa.length) {
    console.log("Nama siswa:", namaSiswa[indeks]);
} else {
    console.log("Indeks tidak tersedia!");
}
