// 1. Fonction addition
function addition(a, b) {
    return a + b;
}

// 2. Fonction estPair
function estPair(n) {
    return n % 2 === 0;
}

// 3. Tests
console.log("Addition :", addition(5, 3));
console.log("Addition :", addition(10, 20));

console.log("Est pair :", estPair(4));
console.log("Est pair :", estPair(7));

// 1. Fonction multiplier
const multiplier = function(a, b) {
    return a * b;
};

// 2. Fonction maximum
const maximum = function(a, b) {
    return a > b ? a : b;
};

// 3. Affichage des résultats
console.log("Multiplication :", multiplier(5, 4));
console.log("Maximum :", maximum(12, 8));

// 1. Fonction carre
const carre = (n) => n * n;

// 2. Fonction estMajeur
const estMajeur = (age) => age >= 18;

// 3. Fonction calculerPrixTTC
const calculerPrixTTC = (prixHT) => prixHT * 1.20;

// Tests
console.log("Carré :", carre(5));
console.log("Est majeur :", estMajeur(20));
console.log("Prix TTC :", calculerPrixTTC(100));

const notes = [12, 8, 15, 6, 18, 10, 14];

// 1. Fonction anonyme calculerMoyenne
const calculerMoyenne = function(notes) {
    let somme = 0;

    notes.forEach((note) => {
        somme += note;
    });

    return somme / notes.length;
};

// 2. Fonction fléchée estAdmis
const estAdmis = (note) => note >= 10;

// 3. Utilisation de filter()
const notesAdmis = notes.filter((note) => note >= 10);

// 4. Utilisation de map()
const notesAugmentees = notes.map((note) => Math.min(note + 1, 20));

// 5. Utilisation de forEach()
notes.forEach((note) => {
    console.log(note);
});

// Affichage des résultats
console.log("Moyenne :", calculerMoyenne(notes));
console.log("Est admis (12) :", estAdmis(12));
console.log("Notes admises :", notesAdmis);
console.log("Notes augmentées :", notesAugmentees);

// Fonction calculer
function calculer(a, b, operation) {
    return operation(a, b);
}

// 1. Appel avec une fonction anonyme
const resultat1 = calculer(10, 5, function(a, b) {
    return a + b;
});

console.log("Addition (anonyme) :", resultat1);

// 2. Appel avec une fonction fléchée
const resultat2 = calculer(10, 5, (a, b) => a + b);

console.log("Addition (fléchée) :", resultat2);

// 3. Calcul de la différence avec une fonction fléchée
const resultat3 = calculer(10, 5, (a, b) => a - b);

console.log("Différence :", resultat3);

