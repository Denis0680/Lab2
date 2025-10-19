// --- Lab2: Завдання 1 ---
function printPowsOf2(number) {
  if (typeof number !== 'number') {
    console.log("incorrect type");
    return;
  }

  let result = [];
  for (let i = 1; i <= number; i *= 2) {
    result.push(i);
  }
  console.log(`Завдання 1 (вхід: ${number}):`, result.join(', '));
}

console.log("--- Результати Завдання 1 ---");
printPowsOf2("302");
printPowsOf2(null);
printPowsOf2(128);
printPowsOf2(60);
console.log("\n");

// --- Lab2: Завдання 2 ---
function calculateSumOfArray() {
  const initialArray = [3, 2, "2", null, 1.5, 9.5, undefined];
  const sum = initialArray.reduce((acc, currentValue) => {
    if (typeof currentValue === 'number') {
      return acc + currentValue;
    }
    return acc;
  }, 0);
  console.log("--- Результати Завдання 2 ---");
  console.log("Сума чисел у масиві:", sum);
  console.log("\n");
}

calculateSumOfArray();

// --- Lab2: Завдання 3 ---
function printSeasonByMonth(month) {
  let season = "Incorrect month";
  switch (month.toUpperCase()) {
    case "DECEMBER": case "JANUARY": case "FEBRUARY":
      season = "winter";
      break;
    case "MARCH": case "APRIL": case "MAY":
      season = "spring";
      break;
    case "JUNE": case "JULY": case "AUGUST":
      season = "summer";
      break;
    case "SEPTEMBER": case "OCTOBER": case "NOVEMBER":
      season = "autumn";
      break;
  }
  console.log(`Завдання 3 (вхід: ${month}):`, season);
}

console.log("--- Результати Завдання 3 ---");
printSeasonByMonth("SEPTEMBER");
printSeasonByMonth("NOVEMBER");
printSeasonByMonth("JULY");
printSeasonByMonth("APRIL");
console.log("\n");

// --- Lab2: Завдання 4 ---
function calculateWordsInString(string) {
  // Розділяємо рядок за одним або кількома пробілами
  const words = string.trim().split(/\s+/);
  console.log(`Завдання 4 (вхід: "${string}"):`, `${words.length} слова`);
}

console.log("--- Результати Завдання 4 ---");
calculateWordsInString("Easy string for count");
calculateWordsInString("Easy");
calculateWordsInString("Some string with a triple   space");
calculateWordsInString("Some?  string, with a triple   space");