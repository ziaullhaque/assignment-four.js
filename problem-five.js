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
