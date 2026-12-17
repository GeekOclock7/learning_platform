COURS.registre.notion({
  id: 'dichotomie', titre: 'Chercher en coupant en deux', synonymes: ['dichotomie', 'recherche binaire', 'algorithme'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['boucle', 'condition'],
  resume: 'Tu sauras trouver une valeur en quelques essais, même parmi un million.',
  html: String.raw`
<p>Je pense à un nombre entre 1 et 100. Si tu proposes 1, 2, 3…, il te faudra peut-être 100 essais. Propose plutôt <b>50</b>. Je réponds « plus petit » : la moitié des nombres est éliminée. Propose 25, et ainsi de suite. Sept essais suffisent toujours.</p>
<p>Cette méthode s’appelle la <b>dichotomie</b> : couper en deux, garder la bonne moitié, recommencer. Une méthode de calcul précise comme celle-ci s’appelle un <b>algorithme</b>.</p>
<table><tr><th>Possibilités</th><th>Une par une, au pire</th><th>En coupant en deux</th></tr><tr><td>100</td><td>100 essais</td><td>7 essais</td></tr><tr><td>1 000 000</td><td>1 000 000</td><td>20 essais</td></tr></table>
<h2>En JavaScript</h2>
<pre>let bas = 1, haut = 100;
while (bas &lt; haut) {
  const milieu = Math.floor((bas + haut) / 2);
  if (secret &gt; milieu) bas = milieu + 1;
  else haut = milieu;
}
// bas contient la réponse</pre>
<p><code>Math.floor</code> arrondit au nombre entier du dessous : 50,5 devient 50. À chaque tour, l’intervalle entre <code>bas</code> et <code>haut</code> est divisé par deux.</p>
<h2>À quoi ça sert ?</h2>
<ul><li>Retrouver un mot dans une liste <b>triée</b>, comme dans un dictionnaire ;</li><li>trouver <b>quelle valeur</b> donne un résultat voulu, quand le calcul inverse est compliqué ;</li><li>trouver <b>quelle modification</b> a introduit une panne : on essaie celle du milieu.</li></ul>`,
  ateliers: [
    { id: 'deviner', type: 'javascript', titre: 'Deviner en sept essais', consigne: '<p>Complète la boucle : garde la bonne moitié selon que <code>secret</code> est plus grand que <code>milieu</code> ou non.</p>', indice: '<code>if (secret &gt; milieu) { bas = milieu + 1; } else { haut = milieu; }</code>', depart: 'function deviner(secret) {\n  let bas = 1, haut = 100, essais = 0;\n  while (bas < haut && essais < 100) {\n    const milieu = Math.floor((bas + haut) / 2);\n    essais++;\n    // À compléter\n  }\n  return bas;\n}\n\nconsole.log(deviner(37));', solution: 'function deviner(secret) {\n  let bas = 1, haut = 100, essais = 0;\n  while (bas < haut && essais < 100) {\n    const milieu = Math.floor((bas + haut) / 2);\n    essais++;\n    if (secret > milieu) { bas = milieu + 1; } else { haut = milieu; }\n  }\n  return bas;\n}\n\nconsole.log(deviner(37));', attendu: { tests: [{ expression: 'deviner(37)', vaut: 37, message: 'Le nombre 37 devrait être trouvé.' }, { expression: 'deviner(100)', vaut: 100, message: 'Le nombre 100 devrait être trouvé.' }, { expression: 'deviner(1)', vaut: 1, message: 'Le nombre 1 devrait être trouvé.' }] } }
  ],
  pieges: String.raw`<ul><li><b>L’utiliser sur une liste en désordre.</b> Éliminer une moitié n’a de sens que si tout y est plus petit, ou plus grand.</li>
<li><b>Oublier le <code>+ 1</code>.</b> L’intervalle pourrait ne plus rétrécir, et la boucle ne finirait jamais.</li></ul>`,
  questions: [
    { id: 'combien', q: 'Combien d’essais au plus, en coupant en deux, pour un nombre entre 1 et 100 ?', choix: ['2', '7', '50'], bonne: 1, explication: '100, 50, 25, 13, 7, 4, 2, puis 1.' },
    { id: 'trie', q: 'La dichotomie demande que les valeurs soient dans l’ordre.', vf: true, explication: 'Sinon, on ne sait pas quelle moitié garder.' },
    { id: 'usage', q: 'Une panne est apparue parmi 64 modifications. Laquelle essayer en premier ?', choix: ['Celle du milieu', 'La première', 'Une au hasard'], bonne: 0, explication: 'Tu élimines la moitié des suspectes d’un coup.' }
  ],
  retenir: ['Couper en deux élimine la moitié des possibilités à chaque essai.', 'Il faut que les valeurs soient dans l’ordre.', 'La méthode sert aussi à chercher l’origine d’une panne.']
});
