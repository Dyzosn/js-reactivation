// Item 1: Contains Duplicate

// Restate the problem in my own words: create a function that receives an array and detects
// whether there is a duplicate element. The output is a boolean (true/false).

// Constraints (what input length allows): the array length is 1 to 100,000 elements,
// and each value is between -1,000,000,000 and 1,000,000,000.

// Example 1 by hand: [1, 2, 3, 1]
// Build a Set from the array and convert it back to an array.
// The Set drops the second 1, so the new array is [1, 2, 3] with length 3.
// 3 !== 4 (the original length), so there was a duplicate: return true.

// Example 2 by hand: [1, 2, 3, 4]
// Same approach. The Set drops nothing, so the new array has length 4.
// 4 === 4, so there is no duplicate: return false.

// Pattern name: hash set for seen-before

// Brute force and its complexity: compare each element with every other element,
// and return true as soon as two are equal. That is a loop inside a loop, so O(n^2).

// Plan with Set: build a Set from the array and compare its size with the original length.
// If they differ, there is a duplicate, so return true.

function containsDuplicate(nums) {
    return new Set(nums).size !== nums.length;
}

console.log(containsDuplicate([1, 2, 3, 1])); // Prediction: true
console.log(containsDuplicate([1, 2, 3, 4])); // Prediction: false
console.log(containsDuplicate([1])); // Prediction: false
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); // Prediction: true

// Time and space complexity of my solution: time O(n) because it follows the input size, so it is not fixed like O(1).
// Space O(n) because it also follows the input size for determining the memory needed. My approach sacrifices memory to get a faster process.
// Key insight in one sentence: the Set size will differ from the input array size if a duplicate element got dropped in the process,
// so that difference is the sign that the input array contains a duplicate.

// Item 2: Valid Anagram

// Restate the problem in my own words: create a function that receives two strings, s and t,
// and checks whether they are anagrams. That means s and t must have the same length
// and the same quantity of each letter.

// Constraints (what input length allows): s and t are 1 to 50,000 characters long,
// and contain only lowercase letters from 'a' to 'z'.

// Example 1 by hand: s = "anagram", t = "nagaram"
// Sort the letters of both words, then compare the results.
// s becomes 'aaagmnr' and t becomes 'aaagmnr'.
// They are equal, so return true.

// Example 2 by hand: s = "rat", t = "car"
// Same approach: s becomes 'art' and t becomes 'acr'.
// They are different, so return false.

// Pattern name: sort and match

// Brute force and its complexity: first check that the lengths are equal, otherwise return false.
// Then for each letter of s, scan t for a matching letter. If found, remove that letter from t
// (so repeated letters are not matched twice) and continue. If none is found, return false.
// If every letter of s is matched, return true.
// That is a loop inside a loop (n letters, each scanning up to n letters of t), so O(n^2).

// Plan: sort the letters of both words and compare the resulting strings.
// If they are equal, the words have the same letters in the same quantity,
// so the lengths match too and no separate size check is needed.

function isAnagram(s, t) {
    return s.split('').sort().join('') === t.split('').sort().join('');
}

console.log(isAnagram('anagram', 'nagaram')); // Prediction: true
console.log(isAnagram('rat', 'car')); // Prediction: false
console.log(isAnagram('ab', 'a')); // Prediction: false
console.log(isAnagram('aab', 'abb')); // Prediction: false

// Time and space complexity of my solution: time O(n log n) because the biggest cost in the process is sort(),
// and the remaining steps are noise because they cost less than sort().
// Space O(n) because the memory used follows the input size.
// Key insight in one sentence: compare the sorted versions of both strings, if they match, the words are anagrams.
// (split is needed because sort is an array method, and join turns the array back into a string for the comparison.)

// Re-solve: Valid Anagram

function isAnagramAgain(s, t) {
    return s.split('').sort().join('') === t.split('').sort().join('');
}

console.log(isAnagramAgain('anagram', 'nagaram')); // expected: true
console.log(isAnagramAgain('rat', 'car')); // expected: false
console.log(isAnagramAgain('ab', 'a')); // expected: false
console.log(isAnagramAgain('aab', 'abb')); // expected: false

// Item 3: Two Sum

// Restate the problem in my own words: find the indexes of the two numbers in the array
// that add up to the given target value.

// Constraints (what input length allows): nums has 2 to 10,000 elements, and each element
// and the target are between -1,000,000,000 and 1,000,000,000.

// Example 1 by hand: nums = [2, 7, 11, 15], target = 9
// Use an external object: key = a number already seen, value = its index.
// 2: the partner is 9 - 2 = 7. Is 7 in the object? No. Store 2: 0.
// 7: the partner is 9 - 7 = 2. Is 2 in the object? Yes, at index 0. Return [0, 1].

// Example 2 by hand: nums = [3, 2, 4], target = 6
// 3: the partner is 6 - 3 = 3. Is 3 in the object? No. Store 3: 0.
// 2: the partner is 6 - 2 = 4. Is 4 in the object? No. Store 2: 1.
// 4: the partner is 6 - 4 = 2. Is 2 in the object? Yes, at index 1. Return [1, 2].

// Pattern name: hash map as lookup

// Brute force and its complexity: sum every pair nums[i] and nums[j] with a nested loop
// until the sum equals the target. That is n x n attempts, so O(n^2).

// Plan: one loop only. For each number, ask the object whether its partner (target - nums[i]) is already there.
// If yes, return [the partner's stored index, i]. If not, store the current number with its index and continue.

function twoSum(nums, target) {
    const temp = { [nums[0]]: 0 };
    for (let i = 1; i < nums.length; i++) {
        if (temp[target - nums[i]] !== undefined) return [temp[target - nums[i]], i];
        temp[nums[i]] = i;
    }
}

console.log(twoSum([2, 7, 11, 15], 9)); // Prediction: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // Prediction: [1, 2]
console.log(twoSum([3, 3], 6)); // Prediction: [0, 1]
console.log(twoSum([-1, -2, -3, -4, -5], -8)); // Prediction: [2, 4]

// Time and space complexity of my solution: time O(n) because it uses one loop and each lookup in the object is one step,
// space O(n) because the object can store up to n numbers.
// Key insight in one sentence: match the current nums[i] with its partner (target - nums[i])
// using the previously seen numbers and their indexes stored in an object.

// Re-solve: Two Sum

function twoSumAgain(nums, target) {
    const partnerKeyIndex = { [nums[0]]: 0 };
    for (let i = 1; i < nums.length; i++) {
        const partner = target - nums[i];
        if (partnerKeyIndex[partner] !== undefined) return [partnerKeyIndex[partner], i];
        partnerKeyIndex[nums[i]] = i;
    }
}

console.log(twoSumAgain([2, 7, 11, 15], 9)); // expected: [0, 1]
console.log(twoSumAgain([3, 2, 4], 6)); // expected: [1, 2]
console.log(twoSumAgain([3, 3], 6)); // expected: [0, 1]
console.log(twoSumAgain([-1, -2, -3, -4, -5], -8)); // expected: [2, 4]

// Item 7: Success Check
// What changed compared to 3 August: When I get stuck, I now ask for the pattern or a hint, then piece the rest together myself from it, instead of stopping.