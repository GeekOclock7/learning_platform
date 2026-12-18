COURS.registre.notion({
  id: 'map-set', titre: 'Map et Set : des boîtes spécialisées', synonymes: ['Map', 'Set', 'ensemble', 'dictionnaire', 'sans doublon'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['liste', 'objet'],
  resume: 'Tu sauras retirer des doublons et compter des choses avec deux outils faits pour ça.',
  html: String.raw`
<p>Une liste garde tout, dans l’ordre. Un objet range des valeurs sous des noms. JavaScript propose deux boîtes de plus, chacune faite pour un usage précis.</p>
<h2>Set : jamais deux fois la même chose</h2>
<pre>const vus = new Set();
vus.add("Pikachu"); vus.add("Évoli"); vus.add("Pikachu");
vus.size;            // 2
vus.has("Évoli");    // true
[...new Set([3, 1, 3, 2])]   // [3, 1, 2] : les doublons sont partis</pre>
<p>C’est la façon la plus simple de retirer les doublons d’une liste.</p>
<h2>Map : une étiquette, une valeur</h2>
<pre>const compte = new Map();
for (const genre of ["action", "course", "action"]) {
  compte.set(genre, (compte.get(genre) ?? 0) + 1);
}
compte.get("action");   // 2</pre>
<p>Une <b>Map</b> associe une clé à une valeur, comme un objet. Mais la clé peut être n’importe quoi, l’ordre d’ajout est gardé, et <code>size</code> donne le nombre d’entrées. C’est l’outil naturel pour <b>regrouper</b> ou <b>compter</b>.</p>
<div class="analogie"><p>Un Set, c’est la liste des invités : un nom n’y figure qu’une fois. Une Map, c’est le vestiaire : chaque ticket correspond à un manteau.</p></div>`,
  ateliers: [
    { id: 'compter', type: 'javascript', titre: 'Compter les genres', consigne: '<p>Complète <code>compter</code> : elle renvoie une Map qui donne, pour chaque genre, combien de fois il apparaît.</p>', indice: 'Dans la boucle : <code>m.set(g, (m.get(g) ?? 0) + 1);</code>', depart: 'function compter(genres) {\n  const m = new Map();\n  for (const g of genres) {\n    // à compléter\n  }\n  return m;\n}\n\nconsole.log(compter(["action", "course", "action"]));', solution: 'function compter(genres) {\n  const m = new Map();\n  for (const g of genres) {\n    m.set(g, (m.get(g) ?? 0) + 1);\n  }\n  return m;\n}\n\nconsole.log(compter(["action", "course", "action"]));', attendu: { tests: [{ expression: 'compter(["action", "course", "action"]).get("action")', vaut: 2, message: '« action » apparaît deux fois.' }, { expression: 'compter(["action", "course", "action"]).size', vaut: 2, message: 'Il y a deux genres différents.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Écrire <code>map["clé"]</code>.</b> Cela crée une case d’objet, pas une entrée de la Map. Utilise <code>get</code> et <code>set</code>.</li>
<li><b>Envoyer une Map en JSON tel quel.</b> <code>JSON.stringify</code> donne <code>{}</code>. Transforme-la d’abord : <code>Object.fromEntries(map)</code>.</li></ul>`,
  questions: [
    { id: 'doublon', q: 'Que vaut <code>new Set([1, 1, 2]).size</code> ?', choix: ['3', '2', '1'], bonne: 1, explication: 'Le 1 en double n’est gardé qu’une fois.' },
    { id: 'map', q: 'Quel outil pour compter combien de fois revient chaque genre ?', choix: ['Une Map', 'Un Set', 'Un texte'], bonne: 0, explication: 'Une clé par genre, un nombre par clé.' },
    { id: 'taille', q: 'Comment lire une valeur dans une Map ?', choix: ['<code>map.valeur</code>', '<code>map[0]</code>', '<code>map.get(clé)</code>'], bonne: 2, explication: 'Et <code>set</code> pour écrire.' }
  ],
  retenir: ['Un Set garde chaque valeur une seule fois.', 'Une Map associe une clé à une valeur, avec <code>get</code> et <code>set</code>.', 'Map pour regrouper ou compter, Set pour retirer les doublons.']
});
