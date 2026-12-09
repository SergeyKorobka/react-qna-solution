function getLastItem<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

const lastScore = getLastItem([90, 75, 100]); // number | undefined
const lastTag = getLastItem(["react", "vite"]); // string | undefined

// Пункт 3: версія для чисел.
// function processItems(
//   items: number[],
//   onEach: (item: number, index: number) => void,
// ): void {
//   items.forEach((item, index) => onEach(item, index));
// }

// Пункт 5: узагальнена версія.
function processItems<T>(
  items: T[],
  onEach: (item: T, index: number) => void,
): void {
  items.forEach((item, index) => onEach(item, index));
}

processItems([10, 20, 30], (value, index) => {
  console.log(`#${index + 1}: ${value}`);
});

processItems(["react", "vite"], (value, index) => {
  console.log(`#${index + 1}: ${value.toUpperCase()}`);
});

console.log(lastScore, lastTag);
