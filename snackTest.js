function getInitials(char) {
  return char.charAt().toLowerCase();
}

function createSlug(stringa) {
  if (!stringa) {
    throw new Error("titolo non valido");
  }
  return stringa.toLowerCase();
}

function average(arr) {
  const somma = arr.reduce((acc, n) => acc + n, 0);
  return somma / arr.length;
}

function createsSlug(stringa) {
  return stringa.replaceAll(" ", "-").toLowerCase();
}

function isPalindrome(word) {
  const lowerChar = word.toLowerCase();
  const lastIndex = word.length - 1;
  const numberOfIteration = Math.ceil(word.length / 2);
  for (let i = 0; i < numberOfIteration; i++) {
    let char = lowerChar[i];
    let charMirror = lowerChar[lastIndex - i];
    if (char !== charMirror) {
      return false;
    }
    return true;
  }
}
function findPostById(posts, id) {
  if (isNaN(id)) {
    throw new Error("id non validop");
  }
  return posts.find((p) => p.id === id);
}

module.exports = {
  getInitials,
  createSlug,
  average,
  isPalindrome,
  createsSlug,
  findPostById,
};
