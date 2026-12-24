// String problem-solving practice — Muhammad Jameel
// Each solution has a short explanation of the approach.

// 1. Reverse a string: build the result one character at a time, from the end.
function reverseString(text) {
  let result = '';
  for (let i = text.length - 1; i >= 0; i--) result += text[i];
  return result;
}

// 2. Palindrome check: ignore case, spaces, and punctuation, then compare
// the cleaned text with its reverse.
function isPalindrome(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === reverseString(cleaned);
}

// 3. Count vowels: check each lower-case character against the vowel list.
function countVowels(text) {
  const vowels = 'aeiou';
  let count = 0;
  for (const char of text.toLowerCase()) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

// 4. Longest word: split the sentence into words and keep the longest one seen.
function longestWord(sentence) {
  let longest = '';
  for (const word of sentence.split(' ')) {
    if (word.length > longest.length) longest = word;
  }
  return longest;
}

// 5. Anagram check: two words are anagrams when their sorted letters match.
function isAnagram(first, second) {
  const normalise = (word) => word.toLowerCase().replace(/[^a-z]/g, '').split('').sort().join('');
  return normalise(first) === normalise(second);
}

// 6. Capitalise each word: upper-case the first letter of every word.
function capitaliseWords(sentence) {
  return sentence
    .toLowerCase()
    .split(' ')
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word))
    .join(' ');
}

// 7. Count how often each character appears, using an object as a tally.
function characterFrequency(text) {
  const frequency = {};
  for (const char of text.toLowerCase()) {
    if (char === ' ') continue;
    frequency[char] = (frequency[char] || 0) + 1;
  }
  return frequency;
}

// Examples
console.log('reverseString:', reverseString('shopify')); // yfipohs
console.log('isPalindrome:', isPalindrome('Madam')); // true
console.log('countVowels:', countVowels('Frontend Developer')); // 6
console.log('longestWord:', longestWord('I build Shopify storefronts')); // storefronts
console.log('isAnagram:', isAnagram('listen', 'silent')); // true
console.log('capitaliseWords:', capitaliseWords('shopify developer lahore')); // Shopify Developer Lahore
console.log('characterFrequency:', characterFrequency('liquid')); // { l: 1, i: 2, q: 1, u: 1, d: 1 }
