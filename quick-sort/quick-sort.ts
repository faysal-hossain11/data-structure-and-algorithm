export {};

function quickSort( arr: number[]): number[] {

    if(arr.length <= 1) return arr;

    const pivot = arr[arr.length - 1]
    const left: number[] = [];
    const right: number[] = [];

    for (let i = 0; i < arr.length - 1; i++) {
        arr[i] < pivot ? left.push(arr[i]) : right.push(arr[i])

        
    }

    return [...quickSort(left), pivot, ...quickSort(right)]

}

const data = [3, 9, 1, 5]
console.log(quickSort(data))