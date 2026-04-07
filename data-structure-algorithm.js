var bubbleSort = function (arr) {
    var n = arr.length;
    for (var i = 0; i < n; i++) {
        for (var j = 0; j < n - i; j++) {
            if (arr[j] > arr[j + 1]) {
                var tamp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tamp;
                console.log("Swaping ".concat(arr[j + 1], " and ").concat(arr[j], " : "), arr);
            }
        }
    }
    return arr;
};
var myArray = [3, 9, 1, 5];
console.log("Bubble Sort ", bubbleSort(myArray));
