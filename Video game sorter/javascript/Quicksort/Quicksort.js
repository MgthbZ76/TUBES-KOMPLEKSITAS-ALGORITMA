function compareGames(gameA, gameB, order) {

    // Membandingkan Year sebagai kunci utama
    if (gameA.Year !== gameB.Year) {

        if (order === "asc") {

            return gameA.Year < gameB.Year ? -1 : 1;

        }

        return gameA.Year > gameB.Year ? -1 : 1;
    }

    // Jika Year sama, gunakan Rank
    if (gameA.Rank !== gameB.Rank) {

        return gameA.Rank < gameB.Rank ? -1 : 1;

    }

    // Jika keduanya sama
    return 0;
}

function partition(data, low, high, order, stats) {

    // Memilih elemen paling akhir sebagai pivot
    const pivot = data[high];

    // Batas bagian elemen yang lebih kecil dari pivot
    let i = low - 1;

    // Memeriksa semua elemen sebelum pivot
    for (let j = low; j < high; j++) {

        stats.comparisons++;

        if (
            compareGames(data[j], pivot, order) <= 0
        ) {

            i++;

            // Tukar hanya jika indeks berbeda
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

    // Mengembalikan posisi pivot
    return pivotIndex;
}

export function quickSort(data, order = "asc") {

    // Validasi data
    if (!Array.isArray(data)) {
        throw new TypeError("Data harus berupa array!");
    }

    // Validasi arah pengurutan
    if (order !== "asc" && order !== "desc") {
        throw new Error(
            "Urutan harus asc atau desc!"
        );
    }

    // Membuat penghitung
    const stats = {
        comparisons: 0,
        swaps: 0
    };

    const n = data.length;

    // Menjalankan Quick Sort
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