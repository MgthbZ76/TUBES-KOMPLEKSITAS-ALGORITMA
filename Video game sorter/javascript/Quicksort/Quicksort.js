
/*
 * QUICK SORT
 * Video Game Sorter
 * Lomuto Partition Scheme
 * Pivot: Elemen Terakhir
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
// 2. FUNGSI PARTITION
// ========================================

function partition(data, low, high, order, stats) {

    // Pivot menggunakan elemen terakhir
    const pivot = data[high];

    // Batas bagian kiri
    let i = low - 1;

    // Memeriksa elemen sebelum pivot
    for (let j = low; j < high; j++) {

        stats.comparisons++;

        if (
            compareGames(data[j], pivot, order) <= 0
        ) {

            i++;

            // Tukar jika indeks berbeda
            if (i !== j) {

                const temp = data[i];

                data[i] = data[j];

                data[j] = temp;

                stats.swaps++;
            }
        }
    }

    // Menempatkan pivot pada posisi yang benar
    const pivotIndex = i + 1;

    if (pivotIndex !== high) {

        const temp = data[pivotIndex];

        data[pivotIndex] = data[high];

        data[high] = temp;

        stats.swaps++;
    }

    return pivotIndex;
}


// ========================================
// 3. FUNGSI REKURSIF QUICKSORT
// ========================================

function quickSortRecursive(
    data,
    low,
    high,
    order,
    stats
) {

    // Base Case: berhenti jika data tersisa 0 atau 1
    if (low >= high) {
        return;
    }

    // Melakukan partition
    const pivotIndex = partition(
        data,
        low,
        high,
        order,
        stats
    );

    // Mengurutkan bagian kiri pivot
    quickSortRecursive(
        data,
        low,
        pivotIndex - 1,
        order,
        stats
    );

    // Mengurutkan bagian kanan pivot
    quickSortRecursive(
        data,
        pivotIndex + 1,
        high,
        order,
        stats
    );
}


// ========================================
// 4. FUNGSI UTAMA QUICKSORT
// ========================================

export function quickSort(data, order = "asc") {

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

    // Menjalankan proses Quick Sort
    quickSortRecursive(
        data,
        0,
        n - 1,
        order,
        stats
    );

    // Mengembalikan hasil
    return {
        sortedData: data,
        comparisons: stats.comparisons,
        swaps: stats.swaps
    };
}
