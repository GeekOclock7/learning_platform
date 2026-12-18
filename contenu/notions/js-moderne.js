COURS.registre.notion({
  id: 'js-moderne', titre: 'Les raccourcis du JavaScript moderne', synonymes: ['décomposition', 'destructuring', 'spread', 'chaînage optionnel', '??', 'gabarit de texte'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['objet', 'liste'],
  resume: 'Tu sauras lire les petites écritures qu’on croise partout : accolades à gauche du égal, trois points, point d’interrogation.',
  html: String.raw`
<p>Le JavaScript récent a ajouté des raccourcis. Ils ne font rien de neuf, mais ils raccourcissent le code. Il faut savoir les lire.</p>
<h2>Sortir des cases d’un objet</h2>
<pre>const joueur = { nom: "Léa", score: 12 };
const { nom, score } = joueur;   // nom vaut "Léa", score vaut 12
const [premier, second] = [5, 8];  // premier vaut 5</pre>
<p>C’est la <b>décomposition</b>. Les accolades à gauche du égal disent : « prends ces cases et range-les dans des variables du même nom ».</p>
<h2>Les trois points</h2>
<pre>const a = [1, 2];
const b = [...a, 3];                 // [1, 2, 3]
const copie = { ...joueur, score: 13 }; // même objet, score changé</pre>
<p>Les trois points <b>étalent</b> une liste ou un objet dans un autre. C’est la façon courante de faire une copie modifiée sans toucher à l’original.</p>
<h2>La case qui n’existe peut-être pas</h2>
<pre>joueur.adresse?.ville      // undefined, sans planter
joueur.pseudo ?? "Anonyme"   // "Anonyme" si pseudo est absent</pre>
<p><code>?.</code> s’arrête sans erreur si ce qui est avant est vide. <code>??</code> donne une valeur par défaut quand la valeur est <code>null</code> ou <code>undefined</code>. Contrairement à <code>||</code>, il garde <code>0</code> et le texte vide.</p>
<h2>Le texte avec des trous</h2>
<p>Entre deux accents graves, <code>$&#123;…&#125;</code> insère une valeur dans un texte : <code>&#96;Bonjour $&#123;nom&#125;&#96;</code> donne « Bonjour Léa ».</p>`,
  ateliers: [
    { id: 'profil', type: 'javascript', titre: 'Une copie modifiée', consigne: '<p>Complète <code>renommer</code> : elle renvoie une <b>copie</b> du profil avec le nouveau pseudo, sans modifier l’original.</p>', indice: '<code>return { ...profil, pseudo: nouveau };</code>', depart: 'function renommer(profil, nouveau) {\n  profil.pseudo = nouveau;\n  return profil;\n}\n\nconst moi = { pseudo: "lea", niveau: 3 };\nconsole.log(renommer(moi, "leaB"), moi);', solution: 'function renommer(profil, nouveau) {\n  return { ...profil, pseudo: nouveau };\n}\n\nconst moi = { pseudo: "lea", niveau: 3 };\nconsole.log(renommer(moi, "leaB"), moi);', attendu: { tests: [{ expression: 'renommer({ pseudo: "a", niveau: 3 }, "b")', vaut: { pseudo: 'b', niveau: 3 }, message: 'La copie doit avoir le nouveau pseudo et garder le reste.' }, { expression: '(() => { const o = { pseudo: "a" }; renommer(o, "b"); return o.pseudo; })()', vaut: 'a', message: 'L’original ne doit pas changer.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Confondre <code>??</code> et <code>||</code>.</b> <code>score || 10</code> remplace un score de 0 par 10. <code>score ?? 10</code> garde le 0.</li>
<li><b>Croire que <code>...</code> copie en profondeur.</b> Les objets rangés à l’intérieur restent partagés entre l’original et la copie.</li></ul>`,
  questions: [
    { id: 'decomposer', q: 'Après <code>const { nom } = { nom: "Zoé", age: 9 }</code>, que vaut <code>nom</code> ?', choix: ['{ nom: "Zoé" }', '"Zoé"', '9'], bonne: 1, explication: 'La décomposition sort la case du même nom.' },
    { id: 'defaut', q: 'Que vaut <code>0 ?? 5</code> ?', choix: ['5', 'null', '0'], bonne: 2, explication: '<code>??</code> ne remplace que <code>null</code> et <code>undefined</code>.' },
    { id: 'chaine', q: 'Que vaut <code>[...[1, 2], 3]</code> ?', choix: ['[1, 2, 3]', '[[1, 2], 3]', '6'], bonne: 0, explication: 'Les trois points étalent la liste.' }
  ],
  retenir: ['<code>const { a } = objet</code> sort une case dans une variable.', '<code>...</code> étale une liste ou un objet.', '<code>?.</code> évite le plantage, <code>??</code> donne une valeur par défaut.']
});
