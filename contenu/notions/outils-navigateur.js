COURS.registre.notion({
  id: 'outils-navigateur', titre: 'Les outils du navigateur (F12)', synonymes: ['outils de développement', 'F12', 'inspecteur', 'onglet réseau', 'point d’arrêt', 'devtools'],
  theme: 'page-web', niveau: 'débutant', duree: '8 min', avant: ['page-html', 'demander-donnees'],
  resume: 'Tu sauras ouvrir les outils cachés du navigateur pour voir ce qu’une page fait vraiment.',
  html: String.raw`
<p>Chaque navigateur cache une boîte à outils pour comprendre une page. On l’ouvre avec la touche <b>F12</b>, ou un clic droit puis « Inspecter ». Ce que tu y changes n’est pas enregistré : un rechargement remet la page comme avant.</p>
<h2>Les quatre onglets à connaître</h2>
<table><tr><th>Onglet</th><th>À quoi il sert</th></tr><tr><td><b>Éléments</b> (ou Inspecteur)</td><td>voir le HTML et le CSS de chaque morceau de la page, et les modifier pour essayer</td></tr><tr><td><b>Console</b></td><td>lire les erreurs JavaScript en rouge, et taper du JavaScript pour tester</td></tr><tr><td><b>Réseau</b></td><td>voir chaque demande envoyée au serveur, son code (200, 404…) et sa réponse</td></tr><tr><td><b>Sources</b> (ou Débogueur)</td><td>lire le JavaScript et l’arrêter à une ligne précise</td></tr></table>
<h2>Le réflexe devant une page qui ne marche pas</h2>
<ol><li>Ouvre la <b>Console</b> : une erreur rouge donne souvent le fichier et la ligne en cause.</li><li>Ouvre <b>Réseau</b>, puis recharge la page : une demande en rouge, un <code>404</code> ou un <code>500</code>, montre ce qui a échoué.</li><li>Clique sur cette demande pour lire la réponse du serveur.</li></ol>
<h2>Arrêter le programme pour regarder</h2>
<p>Dans Sources, un clic sur un numéro de ligne pose un <b>point d’arrêt</b>. Quand le programme arrive là, il se fige. Tu peux alors lire la valeur de chaque variable, puis avancer ligne par ligne. C’est souvent plus rapide que d’ajouter des <code>console.log</code> partout.</p>
<div class="analogie"><p>C’est comme ouvrir le capot d’une voiture pendant que le moteur tourne : tu vois chaque pièce bouger, et tu peux même la mettre en pause.</p></div>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Croire qu’on a modifié le site.</b> Ce que tu changes dans les outils disparaît au rechargement. Le vrai fichier est sur le serveur.</li>
<li><b>Coller du code inconnu dans la Console.</b> Quelqu’un qui te demande de le faire cherche souvent à voler ton compte. Ne colle que ce que tu comprends.</li></ul>`,
  questions: [
    { id: 'ouvrir', q: 'Quelle touche ouvre les outils du navigateur ?', choix: ['F12', 'Échap', 'F1'], bonne: 0, explication: 'Ou clic droit, puis « Inspecter ».' },
    { id: 'reseau', q: 'Où voir qu’une demande au serveur a répondu 404 ?', choix: ['Dans la Console uniquement', 'Dans les Éléments', 'Dans l’onglet Réseau'], bonne: 2, explication: 'Chaque demande y apparaît avec son code.' },
    { id: 'arret', q: 'Que fait un point d’arrêt ?', choix: ['Il supprime la ligne', 'Il fige le programme à cette ligne pour l’observer', 'Il ferme la page'], bonne: 1, explication: 'On lit alors les variables.' }
  ],
  retenir: ['F12 ouvre les outils du navigateur.', 'Console pour les erreurs, Réseau pour les demandes.', 'Un point d’arrêt fige le programme pour l’observer.']
});
