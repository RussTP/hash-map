import { HashMap } from "./hash-map.js";

const test = new HashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

console.log(test.get('apple'));     // red
console.log(test.get('grape'));     // purple
console.log(test.get('lion'));      // golden
console.log(test.get('nothere'));   // null

console.log(test.has('apple'));    // true
console.log(test.has('lion'));     // true
console.log(test.has('pizza'));    // false
console.log(test.has('unicorn'));  //false


console.log(test.remove('apple'));   // true 
console.log(test.get('apple'));      // null 
console.log(test.remove('apple'));   // false 
console.log(test.remove('pizza'));   // false 

console.log(test.length());
/*test.clear();
console.log(test.length());  // 0
console.log(test.get('apple'));  //Null
*/
console.log(test.keys());  
console.log(test.values());
console.log(test.entries());