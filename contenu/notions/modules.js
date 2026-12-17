COURS.registre.notion({
  id: 'modules', titre: 'Répartir le code en plusieurs fichiers', synonymes: ['module', 'require', 'import', 'export', 'module.exports'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '8 min', avant: ['fonction', 'objet', 'nodejs'],
  resume: 'Tu sauras comment un fichier de code utilise les fonctions d’un autre.',
  html: String.raw`
<p>Un programme de dix lignes tient dans un fichier. Un programme de dix mille lignes devient impossible à parcourir. On le découpe en <b>modules</b> : un fichier par rôle.</p>
<div class="analogie"><p>Dans un atelier, chaque boîte à outils a une étiquette. Tu prends la boîte « électricité » quand tu en as besoin, sans vider tout l’atelier sur la table.</p></div>
<h2>Dans Node.js</h2>
<p>Le fichier <code>calculs.js</code> dit ce qu’il partage :</p>
<pre>const TAUX = 1.2;
function avecTaxe(prix) { return prix * TAUX; }

module.exports = { avecTaxe };</pre>
<p>Le fichier <code>boutique.js</code> le charge et s’en sert :</p>
<pre>const { avecTaxe } = require('./calculs');
console.log(avecTaxe(10));</pre>
<ul><li><code>module.exports</code> est la vitrine : ce que les autres ont le droit d’utiliser ;</li><li><code>TAUX</code> n’y est pas : il reste <b>privé</b>, invisible ailleurs ;</li><li><code>require</code> charge un fichier du projet (<code>./calculs</code>) ou une bibliothèque installée (<code>express</code>).</li></ul>
<p>Tu verras aussi une écriture plus récente : <code>export</code> et <code>import</code>. L’idée est la même.</p>
<h2>Dans une page web</h2>
<p>Une page peut charger plusieurs fichiers avec plusieurs balises <code>&lt;script&gt;</code>. Sans modules, tous partagent les mêmes noms, et <b>l’ordre compte</b> : le fichier qui fournit les outils doit venir en premier.</p>`,
  ateliers: [
    { id: 'vitrine', type: 'javascript', titre: 'Choisir la vitrine', consigne: '<p>Ici, une fonction joue le rôle d’un fichier : ce qu’elle renvoie est sa vitrine. Partage <code>avecTaxe</code>, mais garde <code>TAUX</code> privé.</p>', indice: 'Remplace l’objet vide : <code>return { avecTaxe };</code>', depart: 'function fichierCalculs() {\n  const TAUX = 1.2;\n  function avecTaxe(prix) { return prix * TAUX; }\n  return {};\n}\n\nconst calculs = fichierCalculs();\nconsole.log(Object.keys(calculs));', solution: 'function fichierCalculs() {\n  const TAUX = 1.2;\n  function avecTaxe(prix) { return prix * TAUX; }\n  return { avecTaxe };\n}\n\nconst calculs = fichierCalculs();\nconsole.log(Object.keys(calculs));', attendu: { tests: [{ expression: 'typeof calculs.avecTaxe === "function" && calculs.avecTaxe(10)', vaut: 12, message: 'calculs.avecTaxe(10) devrait donner 12.' }, { expression: '"TAUX" in calculs', vaut: false, message: 'TAUX doit rester privé.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Découper trop.</b> Cinquante fichiers de trois lignes se lisent aussi mal qu’un seul fichier immense. Un fichier répond à une question.</li>
<li><b>Oublier <code>./</code>.</b> <code>require("calculs")</code> cherche une bibliothèque installée. <code>require("./calculs")</code> cherche ton fichier.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Pourquoi découper un grand programme ?', choix: ['Pour retrouver et modifier plus facilement chaque partie', 'Pour qu’il calcule plus vite', 'Parce que les fichiers sont limités à 100 lignes'], bonne: 0, explication: 'C’est une aide pour les humains, pas pour l’ordinateur.' },
    { id: 'prive', q: 'Une fonction absente de <code>module.exports</code> est…', choix: ['supprimée', 'utilisable seulement dans son propre fichier', 'utilisable partout'], bonne: 1, explication: 'Elle est privée. On peut la changer sans gêner les autres fichiers.' },
    { id: 'ordre', q: 'Dans une page sans modules, quel script charger en premier ?', choix: ['Celui qui contient les outils utilisés par les autres', 'Le plus long', 'Peu importe'], bonne: 0, explication: 'Les autres ont besoin de ses fonctions dès leur chargement.' }
  ],
  retenir: ['Un module est un fichier qui a un rôle précis.', 'Il choisit ce qu’il partage ; le reste est privé.', '<code>require</code> ou <code>import</code> charge un autre fichier.']
});
