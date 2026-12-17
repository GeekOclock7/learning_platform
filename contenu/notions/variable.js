COURS.registre.notion({
  id: 'variable', titre: 'Les variables', synonymes: ['variable', 'constante', 'const', 'let'],
  theme: 'programmation', niveau: 'débutant', duree: '9 min', avant: ['langages-web'],
  resume: 'Tu sauras garder une valeur dans un programme, la réutiliser et la changer.',
  html: String.raw`
<p>Un programme a besoin de retenir des choses : un prix, un nom, un score. Il les range dans des <b>variables</b>.</p>
<div class="analogie"><p>Une variable est une boîte avec une étiquette. L’étiquette est son nom, et ce qu’il y a dedans est sa valeur.</p></div>
<pre>let score = 10;
console.log(score);</pre>
<p>La première ligne se lit : « crée une boîte appelée <code>score</code> et mets 10 dedans ». La seconde affiche le contenu de la boîte : <code>10</code>. Le point-virgule marque la fin d’une instruction.</p>
<h2>Changer la valeur</h2>
<pre>let score = 10;
score = score + 5;</pre>
<p>En mathématiques, la deuxième ligne serait impossible. En programmation, <code>=</code> veut dire <b>« reçoit »</b>. L’ordinateur calcule d’abord la partie droite, 10 + 5, puis range le résultat dans la boîte. <code>score</code> vaut maintenant 15.</p>
<h2>let ou const</h2>
<ul><li><code>let</code> crée une boîte dont on pourra changer la valeur ;</li><li><code>const</code> crée une boîte à laquelle on ne pourra pas donner une autre valeur. C’est une protection contre les erreurs.</li></ul>
<h2>Texte ou nombre</h2>
<p>Un texte se met entre guillemets, un nombre non :</p>
<pre>const prenom = "Léa";
const age = 30;</pre>
<p>Cela change le sens de <code>+</code> : <code>2 + 3</code> donne <code>5</code>, mais <code>"2" + "3"</code> colle les deux textes et donne <code>"23"</code>.</p>
<h2>Une surprise avec les nombres à virgule</h2>
<p><code>0.1 + 0.2</code> donne <code>0.30000000000000004</code>. L’ordinateur compte avec des 0 et des 1, et certains nombres n’y tombent pas juste, comme un tiers chez nous. Pour de l’argent, compte plutôt en centimes, avec des nombres entiers. <code>Math.round(7.6)</code> donne <code>8</code> : <code>Math</code> est la boîte à outils de JavaScript pour les calculs.</p>`,
  ateliers: [{
    id: 'panier', type: 'javascript', titre: 'Calculer un total',
    consigne: '<p>Le pain coûte 2 euros et le fromage 6 euros. Complète la ligne pour que <code>total</code> contienne leur somme, en utilisant les deux variables.</p>',
    indice: 'À droite du <code>=</code>, additionne les deux boîtes par leur nom : <code>pain + fromage</code>.',
    depart: 'const pain = 2;\nconst fromage = 6;\nconst total = 0;\nconsole.log(total);', solution: 'const pain = 2;\nconst fromage = 6;\nconst total = pain + fromage;\nconsole.log(total);',
    attendu: { sortie: '8' }, bravo: 'Si un prix change, le total suivra tout seul.'
  }],
  pieges: String.raw`<ul><li><b>Les majuscules comptent.</b> <code>Score</code> et <code>score</code> sont deux noms différents.</li>
<li><b>Oublier les guillemets.</b> Sans eux, <code>Léa</code> est pris pour le nom d’une boîte, qui n’existe pas.</li>
<li><b>Les espaces dans un nom sont interdits.</b> On écrit souvent <code>prixTotal</code>, avec une majuscule au deuxième mot.</li></ul>`,
  questions: [
    { id: 'egal', q: 'Que veut dire <code>=</code> dans <code>age = 30</code> ?', choix: ['« age est-il égal à 30 ? »', '« range 30 dans age »', '« affiche 30 »'], bonne: 1, explication: 'Un seul signe égal range une valeur. Pour comparer, on en écrit trois.' },
    { id: 'suite', q: 'Après <code>let a = 4; a = a + 1;</code>, combien vaut <code>a</code> ?', choix: ['4', '5', '41'], bonne: 1, explication: 'La partie droite est calculée d’abord : 4 + 1, soit 5. Le résultat remplace l’ancienne valeur.' },
    { id: 'colle', q: 'Que donne <code>"1" + "1"</code> ?', choix: ['<code>"11"</code>', '<code>2</code>', 'Une erreur'], bonne: 0, explication: 'Entre guillemets, ce sont des textes : <code>+</code> les colle l’un à l’autre.' },
    { id: 'const', q: 'On peut donner une nouvelle valeur à une variable créée avec <code>const</code>.', vf: false, explication: 'JavaScript affiche une erreur. Si la valeur doit changer, on utilise <code>let</code>.' }
  ],
  retenir: ['Une variable est une boîte avec un nom et une valeur.', '<code>=</code> range la valeur de droite dans la boîte de gauche.', 'Le texte se met entre guillemets, pas les nombres.']
});
