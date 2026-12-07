// Data awal
let nilaiPraktik = [80, 70, 90, 65, 75, 85];
const batasTuntas = 75;

// Tahap 1: Tampilkan Nilai
function tampilkanNilai(arrNilai) {
    console.log("\nDaftar Nilai Praktik:");
    for (let i = 0; i < arrNilai.length; i++) {
        console.log(`Siswa ${i + 1}: ${arrNilai[i]}`);
    }
}

// Tahap 2: Hitung Rata-rata
function hitungRataRata(arrNilai) {
    if (arrNilai.length === 0) {
        return 0;
    }

    let total = 0;
    for (let i = 0; i < arrNilai.length; i++) {
        total += arrNilai[i];
    }

    return total / arrNilai.length;
}

// Tahap 3: Hitung Jumlah Tuntas
function hitungJumlahTuntas(arrNilai, batas) {
    let jumlah = 0;
    for (let i = 0; i < arrNilai.length; i++) {
        if (arrNilai[i] > batas) {
            jumlah++;
        }
    }
    return jumlah;
}

// Tahap 4: Tampilkan Rekapitulasi
console.log("==== NILAI PRAKTIK SISWA ====");
tampilkanNilai(nilaiPraktik);

const rataRata = hitungRataRata(nilaiPraktik);
const jumlahSiswa = nilaiPraktik.length;
const jumlahTuntas = hitungJumlahTuntas(nilaiPraktik, batasTuntas);
const jumlahBelumTuntas = jumlahSiswa - jumlahTuntas;

console.log("\n==== REKAPITULASI ====");
console.log(`Jumlah Siswa: ${jumlahSiswa}`);
console.log(`Nilai Rata-rata: ${rataRata}`);
console.log(`Jumlah Siswa Tuntas: ${jumlahTuntas}`);
console.log(`Jumlah Siswa Belum Tuntas: ${jumlahBelumTuntas}`);


// =========== TAHAP 5: PENGUJIAN ===========
console.log("\n" + "=".repeat(40));
console.log("==== HASIL PENGUJIAN ====");

nilaiPraktik = [60, 65, 70, 80, 90]; // Data baru pengujian

tampilkanNilai(nilaiPraktik);

const ujiRataRata = hitungRataRata(nilaiPraktik);
const ujiTuntas = hitungJumlahTuntas(nilaiPraktik, batasTuntas);
const ujiBelumTuntas = nilaiPraktik.length - ujiTuntas;

console.log("\nHasil Pengujian:");
console.log(`Jumlah Siswa: ${nilaiPraktik.length}`);
console.log(`Nilai Rata-rata: ${ujiRataRata}`);
console.log(`Jumlah Siswa Tuntas: ${ujiTuntas}`);
console.log(`Jumlah Siswa Belum Tuntas: ${ujiBelumTuntas}`);