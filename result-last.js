// Problem-01 : Train TT's Fine Calculator
function totalFine(fare) {
  // You have to write your code here
  if (fare <= 0 || typeof fare != "number") {
    return "Invalid";
  }
  let charge = fare * (20 / 100);
  let fine = charge + 30;
  let finalFine = fine + fare;
  return finalFine;
}
// console.log(totalFine(50));

//Problem-02 : Clean & Capitalize Characters
function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  }
  const result = str.split(" ").join("").toUpperCase();
  return result;
}
// console.log(onlyCharacter("  h e llo wor   ld"));

// Problem-03 : FIFA Best Team Award
function bestTeam(player1, player2) {
  // You have to write your code here
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  let team1 = player1.foul + player1.cardY + player1.cardR;
  let team2 = player2.foul + player2.cardY + player2.cardR;
  if (team1 < team2) {
    return player1.name;
  } else if (team2 < team1) {
    return player2.name;
  } else {
    return "Tie";
  }
}

// console.log(
//   bestTeam(
//     { name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
//     { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }
//   )
// );

// Problem-04: Same Same But Different  😕
function isSame(arr1, arr2) {
  // You have to write your code here
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}
// console.log(isSame([1, 2, 3], [1, 2, 3]));

// Problem-05: Exam Result Report Generator
function resultReport(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  if (marks.length === 0) {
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

  return { finalScore: round, pass: pass, fail: fail };
}
// console.log(resultReport([]));
