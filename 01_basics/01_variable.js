var name = "Sonali";
let age = 25;
const country = "India";

console.log(name);
console.log(age);
console.log(country);
// variables declared with var keyword
var  n=20;
var n =10;
{
  var n =45;
  console.log(n);
}
console.log(n);//The Vaiable declared with var key word is redeclared  and reassigned and it is  function and globlally scoped variable
// veriable with let keyword 
let num =12.3;
num =13.5;
console.log(num);
{
  let num = 15.6;
  console.log(num);
}
console.log(num);


const accountId =1445454;
// accountId=234;//This show error  due to assignment to constant veriable
console.log(accountId);

 let accountEmail ="sonali@0708";
  accountEmail ="jagyulakoj.com";
  console.log(accountEmail);//this not give the error ,this assignment the veriable with new variable

 var accountPassword="1234";
    accountPassword="23535";
    console.log(accountPassword);//This is also similar to let and not used now because of block scop and function scope

   accountCity="Rajastan";//We can used this type of assignment but generally ,we not prefered

   let accountState;
   console.table([accountId,accountPassword,accountCity,accountState,accountEmail]);
   
   console.log([accountId,accountPassword,accountCity,accountState,accountEmail]);