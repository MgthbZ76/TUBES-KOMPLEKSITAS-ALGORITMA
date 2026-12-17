// Best case: data sudah terurut, tidak ada pertukaran
export function createBestCase(sortedData) {

    const result = [];

    for (let i = 0; i < sortedData.length; i++) {
        result.push(sortedData[i]);
    }

    return result;
}


// Average case: data diacak (Fisher-Yates dengan seed tetap)
export function createAverageCase(sortedData, seed = 42) {

    const result = [];

    for (let i = 0; i < sortedData.length; i++) {
        result.push(sortedData[i]);
    }

    let state = seed;

    for (let i = result.length - 1; i > 0; i--) {

        state = (state * 48271) % 2147483647;

        const j = state % (i + 1);

        const temp = result[i];

        result[i] = result[j];

        result[j] = temp;
    }

    return result;
}


// Worst case: setiap iterasi memerlukan pertukaran (n - 1 swaps)
// Elemen terkecil diletakkan di posisi terakhir, sisanya tetap terurut
export function createWorstCase(sortedData) {

    const result = [];

    // Semua elemen kecuali yang terkecil
    for (let i = 1; i < sortedData.length; i++) {
        result.push(sortedData[i]);
    }

    // Elemen terkecil diletakkan terakhir
    if (sortedData.length > 0) {
        result.push(sortedData[0]);
    }

    return result;
}