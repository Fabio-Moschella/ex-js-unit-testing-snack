const { describe } = require("node:test");
const {
  getInitials,
  createSlug,
  average,
  isPalindrome,
  createsSlug,
  findPostById,
} = require("./snackTest.js");

describe("manipolazione delle stringhe", () => {
  test("La funzione getInitials restituisce le iniziali di un nome completo.", () => {
    expect(getInitials("Mario")).toBe("m");
  });
  test("La funzione isPalindrome verifica se una stringa è un palindromo.", () => {
    expect(isPalindrome("girafarig")).toBeTruthy();
    expect(isPalindrome("giioco")).toBeFalsy();
  });
});

describe("manipolazione degli array", () => {
  const arrNumbers = [6, 18];

  test("La funzione average calcola la media aritmetica di un array di numeri.", () => {
    expect(average(arrNumbers)).toBe(12);
  });
  const posts = [
    {
      id: 1,
      title: "Introduzione a JavaScript",
      slug: "introduzione-a-javascript",
    },
    {
      id: 2,
      title: "Come creare una funzione in JS",
      slug: "come-creare-una-funzione-in-js",
    },
  ];

  test("La funzione findPostById restituisce il post corretto dato l’array di post e l’id", () => {
    expect(findPostById(posts, 2)).toEqual({
      id: 2,
      title: "Come creare una funzione in JS",
      slug: "come-creare-una-funzione-in-js",
    });
    expect(() => findPostById(posts, "laalla").toTrhow("id non valido"));
  });
});

describe("generazione di slug", () => {
  test("La funzione createSlug restituisce una stringa in lowercase.", () => {
    expect(createSlug("TUTTEcose")).toBe("tuttecose");
  });

  test("La funzione createsSlug sostituisce gli spazi con -.", () => {
    expect(createsSlug("Questo e un test")).toBe("questo-e-un-test");
  });

  test("La funzione createSlug lancia un errore se il titolo è vuoto o non valido.", () => {
    expect(() => createSlug("")).toThrow("titolo non valido");
    expect(() => createSlug(null)).toThrow("titolo non valido");
  });
});
