COURS.registre.notion({
  id: 'recursivite', titre: 'Une fonction qui s’appelle elle-même', synonymes: ['récursivité', 'récursion', 'fonction récursive', 'cas de base'],
  theme: 'programmation', niveau: 'avancé', duree: '8 min', avant: ['fonction', 'liste'],
  resume: 'Tu sauras écrire une fonction récursive, et pourquoi elle doit toujours savoir s’arrêter.',
  html: String.raw`
<p>Certains problèmes contiennent une version plus petite d’eux-mêmes. Un dossier contient des fichiers et… d’autres dossiers, qui contiennent des fichiers et d’autres dossiers. Pour les parcourir, une fonction peut <b>s’appeler elle-même</b> : c’est la <b>récursivité</b>.</p>
<div class="analogie"><p>Des poupées russes : pour compter les poupées, tu ouvres la première, et tu recommences avec celle qu’elle contient. Tu t’arrêtes quand la poupée ne s’ouvre plus.</p></div>
<h2>Deux ingrédients</h2>
<pre>function compteARebours(n) {
  if (n === 0) {            // 1. le cas de base : on s’arrête
    console.log("Partez !");
    return;
  }
  console.log(n);
  compteARebours(n - 1);    // 2. l’appel sur un problème plus petit
}
compteARebours(3);   // 3, 2, 1, Partez !</pre>
<ol><li>Le <b>cas de base</b> : la situation où l’on répond sans s’appeler.</li><li>L’<b>appel récursif</b>, sur un problème plus petit, qui se rapproche du cas de base.</li></ol>
<h2>Parcourir une arborescence</h2>
<pre>function taille(dossier) {
  let total = 0;
  for (const element of dossier.contenu) {
    total += element.contenu ? taille(element) : element.octets;
  }
  return total;
}</pre>
<p>Un fichier donne sa taille ; un sous-dossier demande sa taille… à la même fonction. Ici, le cas de base est le fichier : sa taille se lit directement, sans nouvel appel.</p>
<h2>Sans cas de base</h2>
<p>La fonction s’appelle sans fin. Chaque appel attend le suivant et prend un peu de mémoire, jusqu’à une erreur, « Maximum call stack size exceeded » dans Chrome et Node.js : la <b>pile des appels</b>, la liste des appels qui attendent, est pleine.</p>`,
  ateliers: [
    { id: 'somme', type: 'javascript', titre: 'Additionner jusqu’à n', consigne: '<p>Écris <code>somme(n)</code>, qui renvoie 1 + 2 + … + n, <b>de façon récursive</b> : la somme jusqu’à n, c’est n plus la somme jusqu’à n − 1. La somme jusqu’à 0 vaut 0.</p>', indice: '<code>if (n === 0) return 0; return n + somme(n - 1);</code>', depart: 'function somme(n) {\n  // à compléter\n}\n\nconsole.log(somme(4));', solution: 'function somme(n) {\n  if (n === 0) return 0;\n  return n + somme(n - 1);\n}\n\nconsole.log(somme(4));', attendu: { tests: [{ expression: 'somme(4)', vaut: 10, message: '1 + 2 + 3 + 4 = 10.' }, { expression: 'somme(0)', vaut: 0, message: 'Le cas de base : la somme jusqu’à 0 vaut 0.' }, { expression: 'somme(100)', vaut: 5050, message: 'Jusqu’à 100, on obtient 5050.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Oublier le cas de base.</b> La fonction tourne jusqu’à remplir la pile des appels.</li>
<li><b>Un appel qui ne rapproche pas du cas de base.</b> <code>f(n)</code> qui appelle <code>f(n)</code> ne finit jamais.</li></ul>`,
  questions: [
    { id: 'arret', q: 'À quoi sert le cas de base ?', choix: ['À arrêter les appels', 'À accélérer la fonction', 'À afficher le résultat'], bonne: 0, explication: 'Sans lui, la fonction ne s’arrête jamais.' },
    { id: 'dossiers', q: 'Pour quel problème la récursivité est-elle naturelle ?', choix: ['Additionner deux nombres', 'Parcourir des dossiers dans des dossiers', 'Afficher un titre'], bonne: 1, explication: 'Le problème contient une version plus petite de lui-même.' },
    { id: 'pile', q: 'Que signifie « Maximum call stack size exceeded » ?', choix: ['Le disque est plein', 'Le réseau est coupé', 'La pile des appels est pleine, souvent faute de cas de base'], bonne: 2, explication: 'Trop d’appels attendent les uns les autres.' }
  ],
  retenir: ['Une fonction récursive s’appelle elle-même.', 'Elle a toujours un cas de base qui l’arrête.', 'Chaque appel doit rapprocher du cas de base.']
});
