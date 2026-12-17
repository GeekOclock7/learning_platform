COURS.registre.notion({
  id: 'tester', titre: 'Tester son code', synonymes: ['test', 'test automatique', 'fonction pure', 'cas limite'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '8 min', avant: ['fonction', 'condition'],
  resume: 'Tu sauras vérifier une fonction avec de petits essais qu’on peut relancer.',
  html: String.raw`
<p>Tu corriges une ligne, et quelque chose casse ailleurs. Pour le savoir tout de suite, on écrit des <b>tests</b> : de petits programmes qui lancent une fonction et comparent le résultat à celui attendu.</p>
<pre>function remise(prix) {
  return prix &gt;= 100 ? prix * 0.9 : prix;
}

if (remise(200) !== 180) throw new Error("remise(200) est faux");
if (remise(50) !== 50) throw new Error("remise(50) est faux");</pre>
<div class="analogie"><p>Avant un départ, le pilote suit toujours la même liste de contrôles. Il ne se dit pas « hier, ça marchait ».</p></div>
<h2>Que tester ?</h2>
<ul><li>Un cas <b>ordinaire</b> ;</li><li>les <b>cas limites</b> : zéro, une liste vide, la valeur exacte du seuil (ici 100) ;</li><li>une <b>ancienne erreur</b>, pour qu’elle ne revienne pas. On parle de test de <b>non-régression</b>.</li></ul>
<h2>Des fonctions faciles à tester</h2>
<p>Une fonction <b>pure</b> donne toujours le même résultat pour les mêmes valeurs, et ne touche ni au réseau ni aux fichiers. Elle se teste en une ligne. D’où un bon conseil : sépare les <b>calculs</b> du reste.</p>
<h2>Trois niveaux de vérification</h2>
<table><tr><th>Contrôle</th><th>Ce qu’il prouve</th></tr><tr><td><code>node --check fichier.js</code></td><td>le texte est bien écrit, sans dire si le résultat est juste</td></tr><tr><td>Un test</td><td>la fonction donne le bon résultat dans ces cas</td></tr><tr><td>Un essai sur le vrai site</td><td>l’ensemble marche vraiment</td></tr></table>`,
  ateliers: [
    { id: 'limite', type: 'javascript', titre: 'Trouver l’erreur à la limite', consigne: '<p>L’entrée est gratuite <b>à partir de 65 ans</b>. Un test échoue : trouve lequel, puis corrige la fonction.</p>', indice: 'À 65 ans pile, <code>&gt;</code> répond faux. Utilise <code>&gt;=</code>.', depart: 'const gratuit = (age) => age > 65;\n\nconsole.log("30 ans :", gratuit(30) === false);\nconsole.log("80 ans :", gratuit(80) === true);\nconsole.log("65 ans :", gratuit(65) === true);', solution: 'const gratuit = (age) => age >= 65;\n\nconsole.log("30 ans :", gratuit(30) === false);\nconsole.log("80 ans :", gratuit(80) === true);\nconsole.log("65 ans :", gratuit(65) === true);', attendu: { tests: [{ expression: 'gratuit(65)', vaut: true, message: 'À 65 ans, l’entrée devrait être gratuite.' }, { expression: 'gratuit(64)', vaut: false, message: 'À 64 ans, l’entrée est payante.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Ne tester que ce qui marche.</b> Les erreurs se cachent aux limites : vide, zéro, très grand.</li>
<li><b>Croire qu’un test réussi prouve tout.</b> Il prouve seulement les cas qu’il essaie.</li></ul>`,
  questions: [
    { id: 'preuve', q: 'Quel cas est le plus utile pour « remise à partir de 100 » ?', choix: ['Seulement 500', 'Exactement 100', 'Aucun'], bonne: 1, explication: 'Les erreurs sont souvent sur la limite : <code>&gt;</code> ou <code>&gt;=</code> ?' },
    { id: 'pure', q: 'Qu’est-ce qu’une fonction pure ?', choix: ['Une fonction qui donne toujours le même résultat pour les mêmes valeurs', 'Une fonction sans paramètre', 'Une fonction très courte'], bonne: 0, explication: 'Elle ne dépend ni du réseau, ni de l’heure, ni de la base.' },
    { id: 'syntaxe', q: '<code>node --check</code> prouve que le programme donne les bons résultats.', vf: false, explication: 'Il vérifie seulement que le code est bien écrit.' }
  ],
  retenir: ['Un test compare un résultat à ce qu’on attend.', 'Teste surtout les limites et les anciennes erreurs.', 'Sépare les calculs du reste : ils se testent facilement.']
});
