/**
 * Direction:
 * Find maximum number of words from given sentences.
 *
 * Expected:
 * 23
 */
const sentences = [
  'Mauris ultricies sed sapien eget malesuada. Suspendisse et aliquet odio, id ultrices erat. Praesent vehicula erat nulla. Aliquam a    lorem urna. Donec.',
  'Duis at tellus et ex bibendum pellentesque sed in nibh. Sed aliquet, diam id mollis facilisis, massa metus accumsan elit, at mattis.   magna.',
  3,
  'Sed non nibh quam. Pellentesque eget ultrices diam. Aliquam diam justo, consectetur ac dui lobortis, vestibulum bibendum lorem. Sed    porta pulvinar.',
];

function result(sentences) {
  if (!Array.isArray(sentences)){
    return 0;
  }
  if (sentences.length == 0){
    return 0;
  }

  // penghitung kata / pembersih
  const countWords = (text) => {
    //potong/trim spasi di awal/akhir,
    const trimmed = text.trim();
    //  kalau setelah di potong ternyata tidak ada maka skip
    if (trimmed === '') return 0;
    // lalu hitung banyak kata setelah pemisah regex menggunakan length
    return trimmed.split(/\s+/).length;
  };

  // pengiterasi
  const maxCountWord = sentences.reduce((maxCount, currentSenteces) => {

    // pada masing2 lakukan pengecekan harus berupa string, kalau tidak maka skip ke index berikutnya 
    if (typeof currentSenteces !== 'string') {
        return maxCount;
    }

    // hitung menggunakan pembersih

    const count = countWords(currentSenteces);

    //balikan nilai terbesar

    return Math.max(count, maxCount);

  }, 0);
  return maxCountWord

}

console.log(result(sentences));
/* 
pikir dulu contoh case elemen yang nantinya bakal error 
1. array tidak ada isinya 
2. isinya bukan string
3. spasi double
4. 
*/


/*
Flow
1. Argumen dari sentences masuk ke func result : statusnya array of string
    - argumen masuk: edge case => harus array, harus ada isinya(tidak boleh 0)
2. pada array lakukan iterasi untuk mengecek masing2 string/index
    - pada masing2 index lakukan pengecekan
        1). harus berupa string, kalau tidak maka skip ke index berikutnya 
        2). potong/trim spasi di awal/akhir, kalau setelah di potong ternyata tidak ada maka skip
        3). kalau setelah dipotong ada, maka hitung yang ada diantara spasi yang sudah dipotong, lalu hitung banyak kata setelah pemisah regex menggunakan length
        4). nilai yang tadi harus disimpan dalam suatu variabel 
        5). variabel itu akan dibandingkan dengan nilai yang sudah dihitung sebelunya, jika > maka ganti variabel itu dengan nilai yang baru saja dihitung
        6). kalau sudah selesai maka kembalikan langsung nilainya
*/