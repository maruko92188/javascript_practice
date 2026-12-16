// https://www.freecodecamp.org/learn/javascript-v9/lab-book-organizer/build-a-book-organizer

const books = [
  { title: "星屑図書館の秘密", authorName: "青葉 遥", releaseYear: 2007 },
  { title: "霧の港町", authorName: "白石 湊", releaseYear: 1937 },
  { title: "機械仕掛けの庭", authorName: "高嶺 澪", releaseYear: 1984 },
  { title: "古地図と銀の鍵", authorName: "森永 律", releaseYear: 1892 },
  { title: "真夜中のパン屋", authorName: "小鳥遊 凛", releaseYear: 2021 },
  { title: "砂漠を渡る手紙", authorName: "大野 圭", releaseYear: 1949 },
  { title: "雨上がりの天文台", authorName: "星野 紬", releaseYear: 1963 },
  { title: "忘れられた王国の歌", authorName: "藤堂 朔", releaseYear: 1908 },
  { title: "ガラス細工の都市", authorName: "水瀬 葵", releaseYear: 1950 },
  { title: "山小屋の料理人", authorName: "桐生 岳", releaseYear: 1925 },
];

function sortByYear(book1, book2) {
  const firstBookYear = book1.releaseYear;
  const secondBookYear = book2.releaseYear;
  if (firstBookYear < secondBookYear) {
    return -1;
  } else if (firstBookYear > secondBookYear) {
    return 1;
  } else {
    return 0;
  }
}

const filteredBooks = books.filter((book) => book.releaseYear < 2010);

console.log(filteredBooks.sort(sortByYear));
// => [ { title: '古地図と銀の鍵', authorName: '森永 律', releaseYear: 1892 },
  // { title: '忘れられた王国の歌', authorName: '藤堂 朔', releaseYear: 1908 },
  // { title: '山小屋の料理人', authorName: '桐生 岳', releaseYear: 1925 },
  // { title: '霧の港町', authorName: '白石 湊', releaseYear: 1937 },
  // { title: '砂漠を渡る手紙', authorName: '大野 圭', releaseYear: 1949 },
  // { title: 'ガラス細工の都市', authorName: '水瀬 葵', releaseYear: 1950 },
  // { title: '雨上がりの天文台', authorName: '星野 紬', releaseYear: 1963 },
  // { title: '機械仕掛けの庭', authorName: '高嶺 澪', releaseYear: 1984 },
  // { title: '星屑図書館の秘密', authorName: '青葉 遥', releaseYear: 2007 } ]
