
const daftarProduk = [
    "Keyboard",
    "Mouse",
    "Monitor",
    "Flashdisk",
    "Headset",
    "Webcam"
];

// Jumlah seluruh produk
console.log("Jumlah produk:", daftarProduk.length);

// Indeks produk terakhir
console.log("Indeks terakhir:", daftarProduk.length - 1);

// Nama produk terakhir
console.log("Produk terakhir:", daftarProduk[daftarProduk.length - 1]);

// Indeks tengah sebelah kiri
const indeksTengah = Math.floor((daftarProduk.length - 1) / 2);

// Nama produk tengah sebelah kiri
console.log("Produk tengah sebelah kiri:", daftarProduk[indeksTengah]);
