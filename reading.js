
// reading.js - a week of reading

let sum = 0;
let bigDays = 0;

// FOR LOOP - one week of reading
for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;

  // Day 4 is a rest day
  if (day === 4) {
    continue;
  }

  sum += pages;

  if (pages > 13) {
    bigDays++;
  }
}

// Calculate average
const average = sum / 6;

// Show results
console.log("Total pages:", sum);
console.log("Days with more than 13 pages:", bigDays);
console.log("Average pages:", average);

// WHILE LOOP - finish a 200-page book
let bookPages = 0;
let bookDays = 0;

while (bookPages < 200) {
  bookPages += 15;
  bookDays++;
}

console.log("Days to finish the book:", bookDays);
console.log("Pages read in total:", bookPages);
