// Array problem-solving practice — Muhammad Jameel
// Each solution has a short explanation of the approach.

// 1. Largest number: walk through the array once, keeping the biggest value seen so far.
function largestNumber(numbers) {
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) largest = numbers[i];
  }
  return largest;
}

// 2. Second-largest number: track the top two values in a single pass.
function secondLargest(numbers) {
  let largest = -Infinity;
  let second = -Infinity;
  for (const n of numbers) {
    if (n > largest) {
      second = largest;
      largest = n;
    } else if (n > second && n !== largest) {
      second = n;
    }
  }
  return second;
}

// 3. Remove duplicates: a Set only keeps unique values, then spread it back into an array.
function removeDuplicates(numbers) {
  return [...new Set(numbers)];
}

// 4. Reverse an array manually: swap items from both ends moving towards the middle.
function reverseArray(items) {
  const result = [...items];
  let left = 0;
  let right = result.length - 1;
  while (left < right) {
    const temp = result[left];
    result[left] = result[right];
    result[right] = temp;
    left++;
    right--;
  }
  return result;
}

// 5. Sum and average: add everything up, then divide by how many items there are.
function sumAndAverage(numbers) {
  let sum = 0;
  for (const n of numbers) sum += n;
  return { sum: sum, average: numbers.length ? sum / numbers.length : 0 };
}

// 6. Count even and odd numbers using the remainder operator.
function countEvenOdd(numbers) {
  let even = 0;
  let odd = 0;
  for (const n of numbers) {
    if (n % 2 === 0) even++;
    else odd++;
  }
  return { even: even, odd: odd };
}

// 7. Two-sum: for each number, check whether the value needed to reach the
// target has already been seen. A Map remembers values and their indexes.
function twoSum(numbers, target) {
  const seen = new Map();
  for (let i = 0; i < numbers.length; i++) {
    const needed = target - numbers[i];
    if (seen.has(needed)) return [seen.get(needed), i];
    seen.set(numbers[i], i);
  }
  return null;
}

// Examples
console.log('largestNumber:', largestNumber([3, 7, 2, 9, 4])); // 9
console.log('secondLargest:', secondLargest([3, 7, 2, 9, 4])); // 7
console.log('removeDuplicates:', removeDuplicates([1, 2, 2, 3, 1, 4])); // [1, 2, 3, 4]
console.log('reverseArray:', reverseArray([1, 2, 3, 4])); // [4, 3, 2, 1]
console.log('sumAndAverage:', sumAndAverage([10, 20, 30])); // { sum: 60, average: 20 }
console.log('countEvenOdd:', countEvenOdd([1, 2, 3, 4, 5, 6])); // { even: 3, odd: 3 }
console.log('twoSum:', twoSum([2, 7, 11, 15], 9)); // [0, 1]
