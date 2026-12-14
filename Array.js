// using Two pointers

// const numbers = [2,7,11,15]
// const target = 13
// Output: [1,2]

// function twoSum(arr, target){
    // using brute-force

    // for(let i=0; i < arr.length-1; i++){
    //     for(let j=1; j < arr.length; j++){
    //         if(arr[i] + arr[j] === target) {
    //             return {numbers: [arr[i], arr[j]], index: [i,j]}
    //         }
    //     }
    // }

    // using Two-pointers both - O(n)
//     let l = 0, r= arr.length-1

//     while(l<r){
//         let sum = arr[l] + arr[r] 
//         if( sum === target) {
//              return {numbers: [arr[l], arr[r]], index: [l,r]}
//         } else if (sum < target) {
//             l++
//         } else {
//             r--;
//         }
//     }
//     return -1;
// }