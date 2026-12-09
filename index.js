const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Entrez une phrase se terminant par un point (.) : ", (phrase) => {
  // Les 3 variables compteurs demandées
  let longueur = 0;
  let nbMots = 1;
  let nbVoyelles = 0;

  const voyelles = "aeiouyAEIOUY";
  let i = 0;
  let caractere = "";

  // Lecture caractère par caractère jusqu'au point
  while (i < phrase.length) {
    caractere = phrase[i];
    longueur++;

    // Compter les voyelles
    if (voyelles.includes(caractere)) {
      nbVoyelles++;
    }

    // Compter les mots (chaque espace sépare deux mots)
    if (caractere === " ") {
      nbMots++;
    }

    // Arrêter dès que le point final est atteint
    if (caractere === ".") {
      break;
    }

    i++;
  }

  // Cas d'une phrase vide réduite au seul point "."
  if (longueur === 1 && phrase[0] === ".") {
    nbMots = 0;
  }

  console.log("\n--- Résultats ---");
  console.log("Longueur de la phrase :", longueur);
  console.log("Nombre de mots        :", nbMots);
  console.log("Nombre de voyelles    :", nbVoyelles);

  rl.close();
});
