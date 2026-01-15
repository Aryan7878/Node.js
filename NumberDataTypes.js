// given arr=[7,9,11,33]
//find the sum of all value and provide the output in rounded off form
//can use math.floor or math.ceil
let arr=[7,9,11,33];
let sum=0;
for(let i=0;i<arr.length;i++){
    sum+=arr[i];
}
console.log(Math.floor(sum));
console.log(Math.ceil(sum));
