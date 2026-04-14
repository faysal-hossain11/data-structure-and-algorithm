const bubbleSort = (arr: number[]) => {

    let n = arr.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i; j++) {

            if (arr[j] > arr[j + 1]) {
                let tamp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tamp

                console.log(`Swaping ${arr[j+1]} and ${arr[j]} : `, arr);
                
            }
        }
    }

    return arr

}
const myArray = [3, 9, 1, 5];
console.log("Bubble Sort ", bubbleSort(myArray));


