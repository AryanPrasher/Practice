/**
 * Practical 10: Merge two JavaScript objects into one.
 * Rule: If duplicate keys exist, values from the SECOND object overwrite the FIRST.
 *
 * Run with: node practical10_merge_objects.js
 */

// Method 1: ES6 Spread Operator (cleanest & most modern, shallow copy)
function mergeWithSpread(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// Method 2: Object.assign() with empty target {} (does NOT mutate obj1)
function mergeWithAssign(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}

// Method 3: Manual Loop (no built-in merge helper)
function mergeManually(obj1, obj2) {
  const result = {};

  for (const key in obj1) {
    if (Object.prototype.hasOwnProperty.call(obj1, key)) {
      result[key] = obj1[key];
    }
  }

  for (const key in obj2) {
    if (Object.prototype.hasOwnProperty.call(obj2, key)) {
      result[key] = obj2[key]; // Second object overwrites duplicate keys
    }
  }

  return result;
}

// ---- Test Data ----
const first = { name: "Amit", age: 20, city: "Delhi", role: "Student" };
const second = { age: 21, city: "Phagwara", course: "B.Tech CSE" };

console.log("First Object :", first);
console.log("Second Object:", second);
console.log("\nMethod 1 (Spread)       :", mergeWithSpread(first, second));
console.log("Method 2 (Object.assign):", mergeWithAssign(first, second));
console.log("Method 3 (Manual Loop)  :", mergeManually(first, second));

// Verify originals were NOT mutated
console.log("\nOriginal first unchanged? :", first.age === 20 && first.city === "Delhi");

// Shallow copy demonstration (tricky viva question!)
const nestedA = { user: { name: "Riya" } };
const nestedB = { active: true };
const shallow = mergeWithSpread(nestedA, nestedB);
shallow.user.name = "Changed!";
console.log("\nShallow Copy Trap — nestedA.user.name:", nestedA.user.name); // "Changed!"
