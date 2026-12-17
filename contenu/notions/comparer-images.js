COURS.registre.notion({
  id: 'comparer-images', titre: 'Comparer deux images', synonymes: ['vision par ordinateur', 'pixel', 'opencv', 'points-clés', 'ORB'],
  theme: 'services', niveau: 'avancé', duree: '9 min', avant: ['fils-travail', 'bibliotheque'],
  resume: 'Tu sauras pourquoi comparer deux photos est difficile, et l’idée qui permet d’y arriver.',
  html: String.raw`
<p>Pour un ordinateur, une image est un tableau de <b>pixels</b>, de petits carrés de couleur. Chaque couleur est faite de trois nombres : rouge, vert, bleu.</p>
<h2>Première idée : comparer pixel par pixel</h2>
<p>Elle marche pour deux copies du même fichier. Mais déplace l’appareil d’un centimètre, et presque tous les pixels changent. Pour l’ordinateur, les deux photos n’ont alors plus rien en commun.</p>
<h2>Meilleure idée : des points-clés</h2>
<ol><li><b>Repérer</b> dans chaque image des détails reconnaissables : un coin, une tache, une lettre. Ce sont les <b>points-clés</b> ;</li><li><b>décrire</b> chacun par des nombres qui changent peu si l’image tourne ou grandit ;</li><li><b>relier</b> les points qui se ressemblent ;</li><li><b>vérifier</b> qu’ils sont tous déplacés de la même façon.</li></ol>
<div class="analogie"><p>Tu reconnais une ville sur deux photos grâce à son clocher, son pont et sa tour. Si les trois sont disposés de la même manière, c’est bien la même ville.</p></div>
<p>La dernière étape est décisive. Deux images différentes ont toujours quelques détails qui se ressemblent par hasard, mais pas dans la même disposition. <b>ORB</b> est une méthode connue pour repérer et décrire ces points, et <b>OpenCV</b> une bibliothèque qui la contient.</p>
<h2>Choisir un seuil</h2>
<p>Le résultat est un score, pas un « oui » ou un « non ». À partir de quel score dire « c’est la même » ? On essaie sur de vraies paires, des bonnes et des mauvaises, et on choisit la limite qui les sépare le mieux. Il restera des erreurs : un score est un <b>indice</b>, à croiser avec d’autres.</p>`,
  ateliers: [
    { id: 'pixels', type: 'javascript', titre: 'Voir l’échec de ses yeux', consigne: '<p>Complète <code>ressemblance</code> : elle renvoie le <b>pourcentage</b> de cases identiques entre deux listes de même longueur. Regarde ensuite le score de la même image décalée d’une case.</p>', indice: 'Compte les cases égales avec <code>a.filter((v, i) =&gt; v === b[i]).length</code>, divise par <code>a.length</code>, puis multiplie par 100.', depart: 'function ressemblance(a, b) {\n  return 0;\n}\n\nconst image   = [0, 1, 0, 1, 0, 1, 0, 1];\nconst decalee = [1, 0, 1, 0, 1, 0, 1, 0];\nconsole.log("Même image :", ressemblance(image, image));\nconsole.log("Décalée d’une case :", ressemblance(image, decalee));', solution: 'function ressemblance(a, b) {\n  return a.filter((v, i) => v === b[i]).length / a.length * 100;\n}\n\nconst image   = [0, 1, 0, 1, 0, 1, 0, 1];\nconst decalee = [1, 0, 1, 0, 1, 0, 1, 0];\nconsole.log("Même image :", ressemblance(image, image));\nconsole.log("Décalée d’une case :", ressemblance(image, decalee));', attendu: { tests: [{ expression: 'ressemblance([1, 2, 3, 4], [1, 2, 3, 4])', vaut: 100, message: 'Deux listes identiques devraient donner 100.' }, { expression: 'ressemblance([1, 2, 3, 4], [1, 2, 0, 0])', vaut: 50, message: 'Deux cases sur quatre devraient donner 50.' }] }, bravo: 'Le motif est le même, et pourtant le score tombe à zéro. Voilà pourquoi on compare des détails, pas des cases.' }
  ],
  pieges: String.raw`<ul><li><b>Régler le seuil sur deux exemples.</b> Il faut beaucoup de paires, dont des cas difficiles : reflets, flou, cadrage.</li>
<li><b>Confondre 0 et « je ne sais pas ».</b> Une image illisible n’est pas une image différente.</li></ul>`,
  questions: [
    { id: 'pixel', q: 'Pourquoi comparer pixel par pixel échoue-t-il entre deux photos du même objet ?', choix: ['Les photos sont trop petites', 'Un léger changement de cadrage modifie presque tous les pixels', 'Les couleurs sont secrètes'], bonne: 1, explication: 'L’objet est le même, mais il n’est plus au même endroit.' },
    { id: 'geometrie', q: 'Pourquoi vérifier que les points sont déplacés de la même façon ?', choix: ['Pour écarter les ressemblances dues au hasard', 'Pour gagner de la mémoire', 'Pour colorier l’image'], bonne: 0, explication: 'Une vraie correspondance est cohérente dans son ensemble.' },
    { id: 'inconnu', q: 'Si une image est illisible, mieux vaut répondre « je ne sais pas » que « différente ».', vf: true, explication: 'Sinon, on prend une décision sans aucune preuve.' }
  ],
  retenir: ['Comparer les pixels échoue dès que le cadrage change.', 'On relie des points-clés, puis on vérifie leur disposition.', 'Un score est un indice, avec un seuil choisi sur de vrais exemples.']
});
