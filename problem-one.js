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
