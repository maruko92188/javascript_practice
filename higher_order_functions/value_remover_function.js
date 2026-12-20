// https://www.freecodecamp.org/learn/javascript-v9/lab-value-remover-function/implement-a-value-remover-function

// 第1引数以外を配列で受け取る
function destroyer(targetArray, ...targets) {
  // filterでtargetsに含まれる要素を取り除く
  return targetArray.filter(target => !targets.includes(target));
}

// destroyer([1, 2, 3, 1, 2, 3], 2, 3)
// targetArray  = [1, 2, 3, 1, 2, 3]
// targets = [2, 3]
// => [1, 1]
