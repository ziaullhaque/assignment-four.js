// // Problem-01 : Train TT's Fine Calculator
// function totalFine(fare) {
//   // You have to write your code here
//   if (fare <= 0 || typeof fare != "number") {
//     return "Invalid";
//   }
//   let charge = fare * (20 / 100);
//   let fine = charge + 30;
//   let finalFine = fine + fare;
//   return finalFine;
// }
// console.log(totalFine(552));
//
//Problem-02 : Clean & Capitalize Characters
function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  }
  // if (str.length === false) {
  //   return "Invalid";
  // }
  const result = str.split(" ").join("").toUpperCase();
  return result;
}
console.log(onlyCharacter("  h e llo wor   ld"));
//
// // Problem-04: Same Same But Different  😕
// function isSame(arr1, arr2) {
//   // You have to write your code here
//   if (Array.isArray(arr1) || Array.isArray(arr2)) {
//     return "Invalid";
//   }
//   //   if (Array.isArray(arr1, arr2) !== false) {
//   //     return "Invalid";
//   //   }
//   //   if (typeof arr1 !== "array" || typeof arr2 !== "array") {
//   //     return "Invalid";
//   //   }
//   if (arr1.length !== arr2.length) {
//     return false;
//   }
//   for (let i = 0; i < arr1.length; i++) {
//     if (arr1[i] !== arr2[i]) {
//       return false;
//     }
//   }
//   return true;
// }
// console.log(isSame([1, undefined, 3], [1, null, 3]));

// //

// const str2 = "Cy   bar- At  tac k  ";
// const rev2 = str2.split(" ").join("").toUpperCase();
// // const rev2 = str2.trim().toLocaleUpperCase();
// console.log(rev2);

function resultReport(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  if (!Array.isArray(marks.length)) {
    return { finalScore: 0, pass: 0, fail: 0 };
  }
  let totalSum = 0;
  let pass = 0;
  let fail = 0;
  for (let mark of marks) {
    totalSum = totalSum + mark;
    if (mark >= 40) {
      pass++;
    } else {
      fail++;
    }
  }

  let average = 0;
  for (let i = 0; i < marks.length; i++) {
    average = average + marks[i];
  }
  let modules = average / marks.length;
  let round = Math.round(modules);

  return { finalScore: round || 0, pass: pass, fail: fail };
//   return { finalScore: round || 0, pass: pass, fail: fail };
}
console.log(resultReport([]));
