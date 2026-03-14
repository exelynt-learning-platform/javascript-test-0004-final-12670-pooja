const MAX_VALUE = 4;
const MATRIX_SIZE = 2 * MAX_VALUE - 1;

for (let row = 0; row < MATRIX_SIZE; row++) {
    let currentRow = "";

    for (let column = 0; column < MATRIX_SIZE; column++) {

        // Distance from each edge
        const distanceTop = row;
        const distanceLeft = column;
        const distanceBottom = MATRIX_SIZE - 1 - row;
        const distanceRight = MATRIX_SIZE - 1 - column;

        // Find minimum distance to determine layer
        const minDistance = Math.min(
            distanceTop,
            distanceLeft,
            distanceBottom,
            distanceRight
        );

        const value = MAX_VALUE - minDistance;

        currentRow += value + " ";
    }

    console.log(currentRow.trim());
}