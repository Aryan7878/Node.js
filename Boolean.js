//check the string is palindrome or not

let str = "Hello";
let reverse = "";
for(let i=str.length-1;i>=0;i--){
    reverse += str[i];
    console.log(reverse);
}
if(str==reverse){
    console.log("palindrome");
}else{
    console.log("not palindrome");
}
