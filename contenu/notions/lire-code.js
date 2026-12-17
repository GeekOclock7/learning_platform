COURS.registre.notion({
  id: 'lire-code', titre: 'Lire le code de quelqu’un d’autre', synonymes: ['lecture de code', 'éditeur de code', 'ternaire', 'fonction de rappel', 'callback'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['fonction', 'condition', 'liste', 'objet'],
  resume: 'Tu sauras dire ce que fait une fonction inconnue, sans comprendre chaque signe.',
  html: String.raw`
<p>On lit bien plus de code qu’on n’en écrit. Et on ne lit pas un programme de la première à la dernière ligne : on cherche une réponse.</p>
<div class="analogie"><p>Devant une recette dans une langue que tu connais mal, tu regardes d’abord le titre, les ingrédients et la photo du résultat. Les détails viennent après.</p></div>
<h2>La méthode en six étapes</h2>
<ol><li>Le <b>nom</b> et le commentaire au-dessus : le but.</li><li>Les <b>paramètres</b> : les ingrédients.</li><li>Les <b><code>return</code></b> : les résultats possibles.</li><li>Les <b><code>if</code></b> : les règles.</li><li>Les <b>appels</b> à d’autres fonctions : ce qui touche la base, le réseau ou l’écran.</li><li><b>Reformule</b> en une phrase. Si tu n’y arrives pas, note ta question et continue.</li></ol>
<h2>Les raccourcis à reconnaître</h2>
<table><tr><th>Écriture</th><th>Se lit</th></tr><tr><td><code>x =&gt; x * 2</code></td><td>une fonction : pour x, donne x fois 2</td></tr><tr><td><code>age &gt;= 18 ? "oui" : "non"</code></td><td>si l’âge est d’au moins 18, « oui », sinon « non »</td></tr><tr><td><code>nom || "inconnu"</code></td><td>le nom, ou « inconnu » s’il est vide</td></tr><tr><td><code>client?.ville</code></td><td>la ville du client, s’il y a un client</td></tr><tr><td><code>n++</code></td><td>ajoute 1 à n</td></tr><tr><td><code>[...liste]</code></td><td>une copie de la liste</td></tr></table>
<p>Une fonction donnée à une autre pour être lancée plus tard s’appelle une <b>fonction de rappel</b>, <i>callback</i> en anglais. C’est comme laisser ton numéro pour qu’on te rappelle.</p>
<h2>Le bon outil</h2>
<p>Un <b>éditeur de code</b>, comme Visual Studio Code, colore les mots et sait chercher dans tout un dossier. Cherche le nom d’une fonction : tu trouveras où elle est définie et qui s’en sert.</p>`,
  ateliers: [
    { id: 'traduire', type: 'javascript', titre: 'Traduire un raccourci', consigne: '<p>Lis cette fonction, puis réécris-la avec un <code>if</code> et un <code>else</code>, sans changer ce qu’elle renvoie.</p>', indice: '<code>if (total &gt;= 50) { return 0; } else { return 5; }</code>', depart: 'const livraison = (total) => total >= 50 ? 0 : 5;\n\n// Réécris-la ici, sous le nom livraisonClaire\n\nconsole.log(livraison(60), livraison(20));', solution: 'const livraison = (total) => total >= 50 ? 0 : 5;\n\nfunction livraisonClaire(total) {\n  if (total >= 50) {\n    return 0;\n  } else {\n    return 5;\n  }\n}\n\nconsole.log(livraison(60), livraison(20));', attendu: { tests: [{ expression: 'typeof livraisonClaire === "function" ? livraisonClaire(50) : "absente"', vaut: 0, message: 'livraisonClaire(50) devrait donner 0 : la livraison est gratuite à partir de 50.' }, { expression: 'typeof livraisonClaire === "function" ? livraisonClaire(49) : "absente"', vaut: 5, message: 'livraisonClaire(49) devrait donner 5.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Vouloir tout comprendre.</b> Accepte de ne pas savoir ce que fait un détail. Continue, il s’éclairera peut-être plus loin.</li>
<li><b>Croire le commentaire plus que le code.</b> Un commentaire peut être ancien. Seul le code est exécuté.</li></ul>`,
  questions: [
    { id: 'debut', q: 'Que regarder en premier dans une fonction inconnue ?', choix: ['La dernière ligne', 'Les signes de ponctuation', 'Son nom et son commentaire'], bonne: 2, explication: 'Ils annoncent le but. Les détails se lisent ensuite.' },
    { id: 'secours', q: 'Que vaut <code>ville || "Paris"</code> si <code>ville</code> est vide ?', choix: ['Rien', '<code>"Paris"</code>', 'Une erreur'], bonne: 1, explication: 'C’est une valeur de secours.' },
    { id: 'chercher', q: 'Comment trouver où une fonction est utilisée ?', choix: ['Chercher son nom dans tout le dossier', 'Lire tous les fichiers', 'La supprimer pour voir'], bonne: 0, explication: 'Un éditeur de code le fait en une seconde.' }
  ],
  retenir: ['Lis d’abord le nom, les paramètres et les <code>return</code>.', 'Reformule en une phrase ce que fait la fonction.', 'Cherche un nom dans tout le projet au lieu de tout lire.']
});
