// https://www.freecodecamp.org/learn/javascript-v9/lab-proofreading-tool/build-a-proofreading-tool

// 渡された文字列が回文かどうか
function isPalindrome(word) {
  const reversedWord = word.split("").reverse().join("");

  let boolean = false;
  if (word.toLowerCase() === reversedWord.toLowerCase()) {
    boolean = true;
  }
  return boolean;
}

// `===`が真偽値を返すので、条件分岐は必要ない
// function isPalindrome(word) {
//   const lowerWord = word.toLowerCase();
//   const reversedWord = lowerWord.split("").reverse().join("");
//   return lowerWord === reversedWord;
// }

// 単語の配列を見て、回文ではない文字列のインデックスを配列で返す
function findPalindromeBreaks(words) {
  const indices = [];
  for (let i = 0; i < words.length; i++) {
    if (!isPalindrome(words[i])) {
      indices.push(i);
    }
  }
  return indices;
}

// 繰り返し出てくるフレーズの始まりのインデックスを配列で返す
// 入力(words)は単語の配列
// wordsの頭から、phraseLength分の単語を使ってフレーズを作る
function findRepeatedPhrases(words, phraseLength) {
  // phraseLengthが単語数より大きいときは空の配列を返す
  if (words.length <= phraseLength) {
    return [];
  }

  const repeatedPhrases = [];
  const phrases = {};
  // フレーズが作られるときのインデックスを記録する
  for (let i = 0; i <= words.length - phraseLength; i++) {
    // フレーズを作る
    const phrase = words.slice(i, i + phraseLength).join(" ");
    // 初めて出てくるフレーズならインデックスを記録する配列を用意する
    if (!phrases[phrase]) {
      phrases[phrase] = [];
    }
    // フレーズが作られた開始インデックスを記録する
    phrases[phrase].push(i);
  }

  // 2回以上出てきたフレーズの開始インデックスを集める
  for (const phrase in phrases) {
    if (phrases[phrase].length >= 2) {
      repeatedPhrases.push(...phrases[phrase]);
    }
  }
  return repeatedPhrases;
}

// textsはwordsを要素にもつ2次元配列
function analyzeTexts(texts, phraseLength) {
  if (texts.length === 0) {
    return [];
  }

  const summaris = [];
  for (const words of texts) {
    const repeatedPhrases = findRepeatedPhrases(words, phraseLength);
    const palindromeBreaks = findPalindromeBreaks(words);
    const result = {
      repeatedPhrases,
      palindromeBreaks
    };
    summaries.push(result);
  }
  return summaris;
}

