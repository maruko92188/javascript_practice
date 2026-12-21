// https://www.freecodecamp.org/learn/javascript-v9/lab-matching-object-filter/implement-a-matching-object-filter

function whatIsInAName(collection, source) {
  // sourceのオブジェクトが持つキーを集める
  const keysOfsource = Object.keys(source);

  // collectionに含まれるオブジェクト(target)を1つずつ取り出して条件に合うものを集める
  return collection.filter(target => {
    // sourceのキーを1つずつ取り出して、targetがそのキーを持ち値が同じかどうかを調べる(falseを返した時点で調べるのをやめる)
    // everyの戻り値(true/false)がfilterのコールバック関数の戻り値になる
    return keysOfsource.every(key => Object.hasOwn(target, key) && source[key] === target[key]);
  });
}

// const collection = [{ first: "Romeo", last: "Montague" }, { first: "Mercutio", last: null }, { first: "Tybalt", last: "Capulet" }];
// const source = { last: "Capulet" };
// whatIsInAName(collection, source) => [{ first: "Tybalt", last: "Capulet" }]

// const collection = [{ "apple": 1, "bat": 2 }, { "bat": 2 }, { "apple": 1, "bat": 2, "cookie": 2 }];
// const source = { "apple": 1, "bat": 2 };
// whatIsInAName(collection, source) => [{"apple": 1, "bat": 2}, {"apple": 1, "bat": 2, "cookie": 2}]
