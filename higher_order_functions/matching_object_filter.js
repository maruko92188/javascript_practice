// https://www.freecodecamp.org/learn/javascript-v9/lab-matching-object-filter/implement-a-matching-object-filter

function whatIsInAName(collection, source) {
  // sourceのオブジェクトが持つキーを集める
  const keysOfsource = Object.keys(source);

  // collectionに含まれるオブジェクト(target)を1つずつ取り出して条件に合うものを集める
  return collection.filter(target => {
    // sourceのキーを一つずつ取り出して、targetがそのキーを持ち値が同じかどうかを調べる
    // everyの戻り値(true/false)がfilterの戻り値になる
    return keysOfsource.every(key => Object.hasOwn(target, key) && source[key] === target[key]);
  });
}

// const collection = [{ first: "Romeo", last: "Montague" }, { first: "Mercutio", last: null }, { first: "Tybalt", last: "Capulet" }];
// const target = { last: "Capulet" };
// whatIsInAName(collection, source) => [{ first: "Tybalt", last: "Capulet" }]

// const collection = [{ "apple": 1, "bat": 2 }, { "bat": 2 }, { "apple": 1, "bat": 2, "cookie": 2 }];
// const target = { "apple": 1, "bat": 2 };
// whatIsInAName(collection, source) => [{"apple": 1, "bat": 2}, {"apple": 1, "bat": 2, "cookie": 2}]
