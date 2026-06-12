
//problem 1
function power(a, b) {
  return a ** b;
}
console.log(power(2, 3));

//problem 2

function isLeapYear(year) {
  if((year % 4 === 0 && year % 100!== 0) || year % 400 === 0) {
    return year + " Leap Year ";
  } else {
    return year + " not Leap Year ";
  }
}
console.log(isLeapYear(2020)); 

//problem 3

function calculateS(a, b, c) {
  return (a + b + c) / 2; 
}

function areaOfTriangle(a, b, c) {
  let S = calculateS(a, b, c);
  let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
  return area.toFixed(2);
}
console.log(areaOfTriangle(3, 4, 5));

//problem 4

function average(m1, m2, m3) {
  return (m1 + m2 + m3) / 3;
}

function percentage(m1, m2, m3, total = 300) {
  return ((m1 + m2 + m3) / total) * 100;
}

function mainFunction(m1, m2, m3) {
  let avg = average(m1, m2, m3);
  let per = percentage(m1, m2, m3);
  console.log("Average: " + avg.toFixed(2));
  console.log("Percentage: " + per.toFixed(2) + "%");
}
mainFunction(80, 90, 70);


//problem 5

function myIndexOf(str, char) {
  for(let i = 0; i < str.length; i++) {
    if(str[i] === char) {
      return i; 
    }
  }
  return -1; 
}
console.log(myIndexOf("hello", "l")); 

//problem 6

function deleteVowels(str) {
  let vowels = "aeiouAEIOU";
  let result = "";
  for(let i = 0; i < str.length; i++) {
    if(!vowels.includes(str[i])) {
      result += str[i];
    }
  }
  return result;
}
console.log(deleteVowels("hello world"));


//problem 7

function countDoubleVowels(str) {
  str = str.toLowerCase();
  let count = 0;
  let vowels = "aeiou";

  for(let i = 0; i < str.length - 1; i++) {
    let pair = str[i] + str[i+1];
    switch(pair) {
      case "aa": case "ae": case "ai": case "ao": case "au":
      case "ea": case "ee": case "ei": case "eo": case "eu":
      case "ia": case "ie": case "ii": case "io": case "iu":
      case "oa": case "oe": case "oi": case "oo": case "ou":
      case "ua": case "ue": case "ui": case "uo": case "uu":
        count++;
        break;
    }
  }
  return count;
}
console.log(countDoubleVowels("Pleases read... gratuity")); 

//problem 8

function toMeters(km) { return km * 1000; }
function toFeet(km) { return km * 3280.84; }
function toInches(km) { return km * 39370.1; }
function toCM(km) { return km * 100000; }

let km = +prompt("Enter distance in KM:");
console.log(km + " KM = " + toMeters(km) + " meters");
console.log(km + " KM = " + toFeet(km).toFixed(2) + " feet");
console.log(km + " KM = " + toInches(km).toFixed(2) + " inches");
console.log(km + " KM = " + toCM(km) + " cm");

//problem 9

let hours = +prompt("Enter hours worked:");
let overtime = 0;

if(hours > 40) {
  overtime = (hours - 40) * 12;
}
console.log("Overtime Pay = Rs " + overtime);

//problem 10

let amount = +prompt("Enter amount to withdraw!");

let hundreds = Math.floor(amount / 100);
amount = amount % 100;

let fifties = Math.floor(amount / 50);
amount = amount % 50;

let tens = Math.floor(amount / 10);

console.log(hundreds + " hundred notes");
console.log(fifties + " fifty notes");
console.log(tens + " ten notes");

