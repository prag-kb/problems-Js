// 1- using Two pointers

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
// --------------------------------------------------------------------------------
// 2- Moving Zeros to Start or End
// const nums = [0,1,0,3,12]
// Output: [1,3,12,0,0]

// using two-pointer

// function movingZeros(arr){
    //To end                                                            To-Start
    // let l = 0;                                                          //let l = arr.length -1
    // for(let r = 0; r < arr.length ; r++) {                              //for(r = arr.length - 1; r >= 0; r--) {
    //     if(arr[r] !== 0) {                                              //if(arr[r] !== 0) {
    //         [arr[l],arr[r]] = [arr[r], arr[l]]                          //[arr[l],arr[r]] = [arr[r],arr[l]]    
    //         l++;                                                        // l--;
    //     }                                                               //  }
    // }                                                                   //}
    // return arr;                                                         // return arr;
// }