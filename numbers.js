// Number problem-solving practice — Muhammad Jameel
// Each solution has a short explanation of the approach.

// 1. FizzBuzz: multiples of 3 print Fizz, multiples of 5 print Buzz,
// and multiples of both print FizzBuzz. Check the combined case first.
function fizzBuzz(limit) {
  const result = [];
  for (let i = 1; i <= limit; i++) {
    if (i % 15 === 0) result.push('FizzBuzz');
    else if (i % 3 === 0) result.push('Fizz');
    else if (i % 5 === 0) result.push('Buzz');
    else result.push(i);
  }
  return result;
}

// 2. Prime check: a prime has no divisors other than 1 and itself.
// It is enough to test divisors up to the square root of the number.
function isPrime(number) {
  if (number < 2) return false;
  for (let i = 2; i * i <= number; i++) {
    if (number % i === 0) return false;
  }
  return true;
}

// 3. Factorial: multiply every whole number from 2 up to n.
function factorial(number) {
  let result = 1;
  for (let i = 2; i <= number; i++) result *= i;
  return result;
}

// 4. Fibonacci sequence: each number is the sum of the two before it.
function fibonacci(count) {
  const sequence = [];
  let a = 0;
  let b = 1;
  for (let i = 0; i < count; i++) {
    sequence.push(a);
    const next = a + b;
    a = b;
    b = next;
  }
  return sequence;
}

// 5. Count digits: keep dividing by 10 (dropping the remainder) until nothing is left.
function countDigits(number) {
  let value = Math.abs(number);
  if (value === 0) return 1;
  let count = 0;
  while (value > 0) {
    count++;
    value = Math.floor(value / 10);
  }
  return count;
}

// Examples
console.log('fizzBuzz:', fizzBuzz(15));
console.log('isPrime(17):', isPrime(17)); // true
console.log('isPrime(18):', isPrime(18)); // false
console.log('factorial(5):', factorial(5)); // 120
console.log('fibonacci(8):', fibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]
console.log('countDigits(2026):', countDigits(2026)); // 4
