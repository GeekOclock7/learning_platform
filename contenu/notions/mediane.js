COURS.registre.notion({
  id: 'mediane', titre: 'Moyenne et médiane', synonymes: ['médiane', 'moyenne', 'valeur aberrante'],
  theme: 'donnees', niveau: 'débutant', duree: '8 min', avant: ['liste'],
  resume: 'Tu sauras résumer une série de nombres sans te laisser tromper par une valeur extrême.',
  html: String.raw`
<p>Cinq personnes gagnent 10, 11, 12, 13 et 100 euros de l’heure. Quel est le salaire « typique » ?</p>
<ul><li>La <b>moyenne</b> additionne tout, puis divise par le nombre de valeurs : 146 ÷ 5 = <b>29,20</b>.</li><li>La <b>médiane</b> est la valeur du milieu, une fois les nombres triés : <b>12</b>.</li></ul>
<p>Presque tout le monde gagne autour de 12. Une seule valeur extrême a tiré la moyenne vers le haut. La médiane, elle, n’a presque pas bougé.</p>
<div class="analogie"><p>Des amis se rangent par taille, et tu regardes celui du milieu. Si le plus grand est remplacé par un géant, la personne du milieu reste la même.</p></div>
<h2>La calculer</h2>
<ol><li>Trie les nombres.</li><li>S’il y en a un nombre impair, prends celui du milieu.</li><li>S’il y en a un nombre pair, prends la moyenne des deux du milieu. Pour 10, 12, 14, 20, c’est 13.</li></ol>
<h2>Les valeurs aberrantes</h2>
<p>Une valeur très éloignée des autres est dite <b>aberrante</b>. Elle peut venir d’une erreur de saisie, ou être vraie mais exceptionnelle. Avant de l’écarter, on se demande toujours d’où elle vient.</p>
<h2>Quand tout ne compte pas pareil</h2>
<p>Une <b>moyenne pondérée</b> donne plus d’importance à certaines valeurs. Un examen compte triple, un devoir compte simple : avec 9 à l’examen et 5 au devoir, on calcule <code>(9 × 3 + 5 × 1) / (3 + 1)</code>, soit 8. Ces multiplicateurs sont les <b>poids</b>.</p>`,
  ateliers: [{ id: 'calcul', type: 'javascript', titre: 'Trouver la valeur du milieu', consigne: '<p>La liste est déjà triée et contient 5 prix. Affiche celui du milieu. En JavaScript, <b>on compte à partir de 0</b> : le premier prix est <code>prix[0]</code>, le deuxième <code>prix[1]</code>.</p>',
    indice: 'Compte sur tes doigts : positions 0, 1, 2, 3, 4. Celle du milieu est la 2.',
    depart: 'const prix = [8, 9, 11, 12, 90];\nconsole.log(prix[0]);', solution: 'const prix = [8, 9, 11, 12, 90];\nconsole.log(prix[2]);', attendu: { sortie: '11' }, bravo: 'La moyenne serait de 26 : le prix de 90 la fausse, mais pas la médiane.' }],
  pieges: String.raw`<ul><li><b>Oublier de trier.</b> La valeur du milieu d’une liste en désordre ne veut rien dire.</li>
<li><b>Trop peu de valeurs.</b> La médiane de deux nombres n’apprend pas grand-chose. Indique toujours combien de valeurs tu as.</li></ul>`,
  questions: [
    { id: 'impair', q: 'Quelle est la médiane de 3, 50, 4 ?', choix: ['50', '4', '19'], bonne: 1, explication: 'Triés : 3, 4, 50. Celle du milieu est 4. 19 est la moyenne.' },
    { id: 'extreme', q: 'Une seule valeur énorme s’ajoute à une longue liste. Qu’est-ce qui change le plus ?', choix: ['La moyenne', 'La médiane', 'Aucune des deux'], bonne: 0, explication: 'La moyenne tient compte de la taille de chaque valeur ; la médiane, seulement de leur ordre.' },
    { id: 'pair', q: 'Quelle est la médiane de 2, 4, 6, 8 ?', choix: ['4', '5', '6'], bonne: 1, explication: 'Le nombre de valeurs est pair : on prend la moyenne des deux du milieu, 4 et 6.' }
  ],
  retenir: ['La médiane est la valeur du milieu d’une liste triée.', 'Une valeur extrême fausse la moyenne, presque pas la médiane.', 'Un résumé n’a de valeur qu’avec assez de données.']
});
