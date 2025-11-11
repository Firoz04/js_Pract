// function basic(){

//     const test = "Hello Bangladesh.";
//     const test1 = "How are you?"
//     //console.log (typeof test);
//     //console.log("WELCOME ");
//     //console.log("BACK \nPAVILION");
//     console.log(test+" "+test1);
// }

// basic()

// function sum(data1, data2){
//     const result = data1 + data2;
//     return result;
// }
// function sub(data1, data2){
//     const result = data1 - data2;
//     return result;
// }
// function div(data1, data2){
//     const result = data1 / data2;
//     return result;
// }
// function mul(data1, data2){
//     const result = data1 * data2;
//     return result;
// }

// console.log("Sum is: "+sum(10,2));
// console.log("sub is: "+sub(10,2));
// console.log("mul is: "+mul(10,2));
// console.log("div is: "+div(10,2));

// for loop
// function variables(){
//     const test = ["Hello", 33, "World", 77, ["one",3,"two"]];
//     for(let i = 0; i < test.length;i++){
//         console.log(`Current data index: ${test[i]}`);
//     }
// }
// variables();

// function evenOdd() {
//   const data = [20, 3, 4, 5, 6, 3, 6,0];

//   for (let i = 0; i < data.length; i++) {
//     if (data[i] == 0) {
//       console.log(`${data[i]} is an even number`);
//     } else if (data[i] % 2 == 0) {
//       console.log(`${data[i]} is an even number`);
//     } else {
//       console.log(`${data[i]} is an odd number`);
//     }
//   }
// }
// evenOdd();

// function evenOdd(data1) {

//   for (let i = 0; i < data1.length; i++) {
//     if (data1[i] == 0) {
//       console.log(`${data1[i]} is an even number`);
//     } else if (data1[i] % 2 == 0) {
//       console.log(`${data1[i]} is an even number`);
//     } else {
//       console.log(`${data1[i]} is an odd number`);
//     }
//   }
// }
// evenOdd( [20, 3, 4, 5, 6, 3, 6,0]);

// factorial
// function factorial(data) {
//   let result = 1;
//   for (let i = 2; i <= data; i++) {
//     result = result * i;
//   }
//   console.log("Result is:" + result);
// }
// factorial(5);


//minmax
function getMax(array){
    let maxValue=array[0];
for(let i=1;i<array.length;i++){
    if(array[i]>maxValue){
        maxValue =array[i];
    }
}
console.log(`Maximum value of the array is: ${maxValue}`);
}
getMax([2,3,44,45,344,4,5]);