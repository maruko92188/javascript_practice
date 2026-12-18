// https://www.freecodecamp.org/learn/javascript-v9/lab-symmetric-difference/lab-symmetric-difference

function diffArray(array1, array2) {
  const filteredArray1 = array1.filter(element => !array2.includes(element));
  const filteredArray2 = array2.filter(element => !array1.includes(element));

  return filteredArray1.concat(filteredArray2);
}

// includes()は配列の要素を先頭から探すのでパフォーマンスが良くない
// Setを使うとパフォーマンスが改善できる
