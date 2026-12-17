/*
 * SELECTION SORT
 * Video Game Sorter
 * Iteratif, in-place
 * Pemilihan: elemen terkecil (menurut urutan) dari bagian belum terurut
 */


// ========================================
// 1. FUNGSI PEMBANDING GAME
// ========================================

function compareGames(gameA, gameB, order) {

    // Membandingkan Year sebagai kunci utama
    if (gameA.Year !== gameB.Year) {

        if (order === "asc") {
            return gameA.Year < gameB.Year ? -1 : 1;
        }

        return gameA.Year > gameB.Year ? -1 : 1;
    }

    // Jika Year sama, Rank ascending
    if (gameA.Rank !== gameB.Rank) {
        return gameA.Rank < gameB.Rank ? -1 : 1;
    }

    return 0;
}


// ========================================
// 2. FUNGSI MENCARI ELEMEN TERPILIH
// ========================================

function findSelectedIndex(data, start, end, order, stats) {

    // Anggap elemen pertama sebagai kandidat terpilih
    let selectedIndex = start;

    // Memeriksa elemen setelah kandidat
    for (let j = start + 1; j <= end; j++) {

        stats.comparisons++;

        if (
            compareGames(data[j], data[selectedIndex], order) < 0
        ) {
            selectedIndex = j;
        }
    }

    return selectedIndex;
}


// ========================================
// 3. FUNGSI UTAMA SELECTION SORT
// ========================================

export function selectionSort(data, order = "asc") {

    // Validasi data
    if (!Array.isArray(data)) {
        throw new TypeError(
            "Data harus berupa array!"
        );
    }

    // Validasi urutan
    if (order !== "asc" && order !== "desc") {
        throw new Error(
            "Urutan harus asc atau desc!"
        );
    }

    // Penghitung operasi
    const stats = {
        comparisons: 0,
        swaps: 0
    };

    const n = data.length;

    // Menjalankan proses Selection Sort
    for (let i = 0; i < n - 1; i++) {

        // Mencari elemen yang harus menempati posisi i
        const selectedIndex = findSelectedIndex(
            data,
            i,
            n - 1,
            order,
            stats
        );

        // Tukar jika indeks berbeda
        if (selectedIndex !== i) {

            const temp = data[i];

            data[i] = data[selectedIndex];

            data[selectedIndex] = temp;

            stats.swaps++;
        }
    }

    // Mengembalikan hasil
    return {
        sortedData: data,
        comparisons: stats.comparisons,
        swaps: stats.swaps
    };
}