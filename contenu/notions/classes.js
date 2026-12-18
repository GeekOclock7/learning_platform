COURS.registre.notion({
  id: 'classes', titre: 'Les classes : un moule à objets', synonymes: ['classe', 'class', 'this', 'new'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['objet', 'fonction'],
  resume: 'Tu sauras lire une classe, fabriquer des objets avec, et comprendre <code>this</code>.',
  html: String.raw`
<p>Quand on fabrique beaucoup d’objets qui se ressemblent, on écrit un <b>moule</b> une fois : une <b>classe</b>. Chaque objet fabriqué avec s’appelle une <b>instance</b>.</p>
<pre>class Compteur {
  constructor(depart) {
    this.valeur = depart;
  }
  ajouter() {
    this.valeur = this.valeur + 1;
    return this.valeur;
  }
}

const c = new Compteur(10);
c.ajouter();   // 11</pre>
<ul><li><code>constructor</code> s’exécute à la fabrication, avec <code>new</code>.</li><li><code>this</code> veut dire « l’objet en train d’être utilisé ». Deux compteurs ont chacun leur propre <code>valeur</code>.</li><li><code>ajouter</code> est une <b>méthode</b> : une fonction rangée dans l’objet.</li></ul>
<div class="analogie"><p>Le moule à gâteaux est la classe. Chaque gâteau sorti du four est une instance : même forme, mais tu peux décorer chacun différemment.</p></div>
<h2>Où on les croise</h2>
<p>Beaucoup d’outils en fournissent : <code>new Map()</code>, <code>new Date()</code>, <code>new URL(…)</code> sont des classes. On en écrit soi-même quand un objet garde un état et a plusieurs actions, par exemple un client qui garde sa connexion ouverte.</p>`,
  ateliers: [
    { id: 'tirelire', type: 'javascript', titre: 'Une tirelire', consigne: '<p>Complète la méthode <code>deposer</code> : elle ajoute la somme à <code>this.total</code> et renvoie le nouveau total.</p>', indice: '<code>this.total = this.total + somme; return this.total;</code>', depart: 'class Tirelire {\n  constructor() {\n    this.total = 0;\n  }\n  deposer(somme) {\n    // à compléter\n  }\n}\n\nconst t = new Tirelire();\nt.deposer(5);\nconsole.log(t.deposer(3));', solution: 'class Tirelire {\n  constructor() {\n    this.total = 0;\n  }\n  deposer(somme) {\n    this.total = this.total + somme;\n    return this.total;\n  }\n}\n\nconst t = new Tirelire();\nt.deposer(5);\nconsole.log(t.deposer(3));', attendu: { tests: [{ expression: '(() => { const t = new Tirelire(); t.deposer(5); return t.deposer(3); })()', vaut: 8, message: '5 puis 3 font 8.' }, { expression: '(() => { new Tirelire().deposer(9); return new Tirelire().total; })()', vaut: 0, message: 'Chaque tirelire a son propre total.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Oublier <code>new</code>.</b> Sans lui, JavaScript refuse d’utiliser la classe et lève une erreur.</li>
<li><b>Oublier <code>this.</code> dans une méthode.</b> <code>valeur</code> tout seul cherche une variable, pas la case de l’objet.</li></ul>`,
  questions: [
    { id: 'moule', q: 'Qu’est-ce qu’une classe ?', choix: ['Un moule pour fabriquer des objets', 'Un fichier CSS', 'Une boucle'], bonne: 0, explication: 'Chaque objet fabriqué est une instance.' },
    { id: 'this', q: 'Quel mot fabrique une instance ?', choix: ['<code>class</code>', '<code>new</code>', '<code>this</code>'], bonne: 1, explication: '<code>new Compteur(10)</code>.' },
    { id: 'new', q: 'Dans une méthode, que désigne <code>this</code> ?', choix: ['La classe entière', 'La page', 'L’objet sur lequel on l’appelle'], bonne: 2, explication: 'Chaque instance a ses propres valeurs.' }
  ],
  retenir: ['Une classe est un moule, <code>new</code> fabrique une instance.', '<code>constructor</code> prépare l’objet.', '<code>this</code> désigne l’objet en cours.']
});
