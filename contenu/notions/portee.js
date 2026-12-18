COURS.registre.notion({
  id: 'portee', titre: 'Où vit une variable : la portée', synonymes: ['portée', 'scope', 'variable locale', 'variable globale'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['variable', 'fonction'],
  resume: 'Tu sauras pourquoi une variable « disparaît » en dehors de ses accolades, et comment en profiter.',
  html: String.raw`
<p>Une variable n’existe pas partout. Elle vit dans le <b>bloc</b> où elle est déclarée, entre les accolades <code>{ }</code> les plus proches. C’est sa <b>portée</b>.</p>
<pre>function saluer() {
  const message = "Bonjour";
  console.log(message);   // marche
}
saluer();
console.log(message);     // erreur : message n’existe pas ici</pre>
<div class="analogie"><p>Une variable est comme un objet posé dans une pièce. Depuis cette pièce, tu le vois. Depuis le couloir, non. Mais depuis la pièce, tu vois aussi ce qui est dans le couloir.</p></div>
<h2>De l’intérieur vers l’extérieur</h2>
<p>Un bloc voit les variables des blocs qui l’entourent, jamais l’inverse :</p>
<pre>const taux = 0.2;              // visible partout dans le fichier
function prixTTC(prix) {
  const taxe = prix * taux;    // taux est visible ici
  return prix + taxe;
}
// taxe n’est pas visible ici</pre>
<h2>Pourquoi c’est une bonne chose</h2>
<p>Deux fonctions peuvent chacune avoir une variable <code>i</code> ou <code>total</code> sans se gêner. Une variable déclarée hors de tout bloc, dite <b>globale</b>, est visible partout : n’importe quelle partie du programme peut la modifier par erreur. On les garde donc rares.</p>
<h2>let, const, et l’ancien var</h2>
<p><code>let</code> et <code>const</code> suivent les accolades. L’ancien mot <code>var</code> ignore les blocs <code>if</code> et <code>for</code> : on le croise dans du vieux code, mais on ne l’utilise plus.</p>`,
  ateliers: [
    { id: 'reparer', type: 'javascript', titre: 'Une variable trop enfermée', consigne: '<p><code>mention</code> doit renvoyer « réussi » si la note est au moins 10, sinon « à revoir ». La variable est déclarée au mauvais endroit : corrige-la.</p>', indice: 'Déclare <code>let texte = "à revoir";</code> avant le <code>if</code>, puis change-la dedans.', depart: 'function mention(note) {\n  if (note >= 10) {\n    let texte = "réussi";\n  }\n  return texte;\n}\n\nconsole.log(mention(12));', solution: 'function mention(note) {\n  let texte = "à revoir";\n  if (note >= 10) {\n    texte = "réussi";\n  }\n  return texte;\n}\n\nconsole.log(mention(12));', attendu: { tests: [{ expression: 'mention(12)', vaut: 'réussi', message: '12 est au moins 10.' }, { expression: 'mention(8)', vaut: 'à revoir', message: '8 est sous 10.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Déclarer une variable dans un <code>if</code> et l’utiliser après.</b> Elle n’existe plus après l’accolade fermante. Déclare-la avant le <code>if</code>.</li>
<li><b>Tout mettre en variables globales.</b> Le programme devient difficile à suivre : n’importe qui peut les changer.</li></ul>`,
  questions: [
    { id: 'bloc', q: 'Où vit une variable déclarée avec <code>const</code> dans une fonction ?', choix: ['Partout dans le fichier', 'Seulement dans cette fonction', 'Dans le navigateur'], bonne: 1, explication: 'Elle disparaît à la fin du bloc.' },
    { id: 'globale', q: 'Qu’est-ce qu’une variable globale ?', choix: ['Une variable très grande', 'Une variable en majuscules', 'Une variable déclarée hors de tout bloc, visible partout'], bonne: 2, explication: 'Pratique, mais risquée.' },
    { id: 'let', q: 'Quel mot ignore les accolades d’un <code>if</code> ?', choix: ['<code>var</code>', '<code>let</code>', '<code>const</code>'], bonne: 0, explication: 'C’est pour cela qu’on ne l’utilise plus.' }
  ],
  retenir: ['Une variable vit entre les accolades où elle est déclarée.', 'Un bloc voit ce qui l’entoure, jamais l’inverse.', 'Utilise <code>let</code> et <code>const</code>, et peu de globales.']
});
