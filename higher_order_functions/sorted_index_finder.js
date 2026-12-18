// https://www.freecodecamp.org/learn/javascript-v9/lab-sorted-index-finder/lab-sorted-index-finder

function getIndexToIns(arry, number) {
  const sortedArry = arry.sort((a, b) => a - b);
  const foundIndex = sortedArry.findIndex((element) => element >= number);
  if (foundIndex === -1) {
    return sortedArry.length;
  } else {
    return foundIndex;
  }
}
