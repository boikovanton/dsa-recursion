/** product: calculate the product of an array of numbers. */

function product(nums) {
  // base case
  if (nums.length === 0) return 1;

  // recursive case
  return nums[0] * product(nums.slice(1));
}

/** longest: return the length of the longest word in an array of words. */

function longest(words) {
  // base case
  if (words.length === 0) return 0;

  // get first word length
  const firstLen = words[0].length;

  // get longest from the rest
  const restLongest = longest(words.slice(1));

  // return the bigger one
  return Math.max(firstLen, restLongest);
}

/** everyOther: return a string with every other letter. */

function everyOther(str) {
  // base case
  if (str.length === 0) return "";

  // take first char + recurse skipping one
  return str[0] + everyOther(str.slice(2));
}

/** isPalindrome: checks whether a string is a palindrome or not. */

function isPalindrome(str) {
  // base case
  if (str.length <= 1) return true;

  // if first and last don't match → not palindrome
  if (str[0] !== str[str.length - 1]) return false;

  // recurse on middle
  return isPalindrome(str.slice(1, -1));
}

/** findIndex: return the index of val in arr (or -1 if val is not present). */

function findIndex(arr, val) {
  // base case
  if (arr.length === 0) return -1;

  // if found at first position
  if (arr[0] === val) return 0;

  // search in the rest
  const idx = findIndex(arr.slice(1), val);

  // if not found → keep -1
  if (idx === -1) return -1;

  // adjust index because we sliced
  return idx + 1;
}

/** revString: return a copy of a string, but in reverse. */

function revString(str) {
  // base case
  if (str.length <= 1) return str;

  // take last char + recurse on the rest
  return str[str.length - 1] + revString(str.slice(0, -1));
}

/** gatherStrings: given an object, return an array of all of the string values. */

function gatherStrings(obj) {
  let result = [];

  for (let key in obj) {
    let value = obj[key];

    if (typeof value === "string") {
      result.push(value);
    } else if (typeof value === "object" && value !== null) {
      result = result.concat(gatherStrings(value));
    }
  }

  return result;
}

/** binarySearch: given a sorted array of numbers, and a value,
 * return the index of that value (or -1 if val is not present). */

function binarySearch(arr, val, left = 0, right = arr.length - 1) {
  // base case
  if (left > right) return -1;

  // find middle
  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === val) return mid;

  if (val < arr[mid]) {
    return binarySearch(arr, val, left, mid - 1);
  } else {
    return binarySearch(arr, val, mid + 1, right);
  }
}

module.exports = {
  product,
  longest,
  everyOther,
  isPalindrome,
  findIndex,
  revString,
  gatherStrings,
  binarySearch
};
