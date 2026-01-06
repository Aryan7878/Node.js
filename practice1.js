//write a for palindrome string

//declare a string
//check in the loop, if reverse string is same
//if same, print output as "yes its palindrome"
//if not, print output as "not palindrome"
// to print in js u need console.log()

let str = "Hello";
let reverse = "";
for (let i = str.length -1; i >= 0; i--){
    reverse += str[i];
    console.log(reverse);
}
if(str === reverse){
    console.log("yes it's a palindrome");
}else{
    console.log("not a palindrome");
}
