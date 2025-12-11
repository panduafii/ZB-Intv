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

  const countWords = (text) => {
    const trimmed = text.trim();
    if (trimmed === '') return 0;
    return trimmed.split(/\s+/).length;
  };

  const maxCountWord = sentences.reduce((maxCount, currentSenteces) => {
    if (typeof currentSenteces !== 'string') {
        return maxCount;
    }

    const count = countWords(currentSenteces);

    return Math.max(count, maxCount);
  }, 0);
  return maxCountWord

}

console.log(result(sentences));
