let mongoose = { a: 1, b: 2 };

// Attach it to the global object:
global.mongoose = mongoose;

console.log(global); 
// → { a: 1, b: 2 }
