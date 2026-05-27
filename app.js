/*
// min:5, max:10
function randomIntBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min); //10.9999 => 10
}

console.log(randomIntBetween(1, 20));

*/

function productDescription(strings, productName, productPrice) {
  console.log(strings);
  console.log(productName);
  console.log(productPrice);

  let prodCategory = 'expensive';

  if (productPrice < 30) {
    prodCategory = 'cheap';
  }

  // return 'This is a product!';
  return `${strings[0]}${prodName}${strings[1]}${prodCategory}`;
}

const prodName = 'JavaScript Course';
// const prodPrice = 29.99;
const prodPrice = 60.99;

const productOutput = productDescription`This product (${prodName}) is ${prodPrice}.`;
console.log(productOutput);
