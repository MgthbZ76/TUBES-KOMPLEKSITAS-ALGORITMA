export function createBalancedPivotOrder(sortedData) {

    const result = [];

    function arrange(low, high) {

        if (low > high) {
            return;
        }

        // Menentukan titik tengah
        const middle = Math.floor(
            (low + high) / 2
        );

        // Menyusun bagian kiri
        arrange(low, middle - 1);

        // Menyusun bagian kanan
        arrange(middle + 1, high);

        // Pivot diletakkan terakhir
        result.push(sortedData[middle]);
    }

    arrange(0, sortedData.length - 1);

    return result;
}