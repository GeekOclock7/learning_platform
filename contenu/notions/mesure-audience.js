COURS.registre.notion({
  id: 'mesure-audience', titre: 'Compter les visites sans pister', synonymes: ['statistiques', 'analytics', 'audience', 'pages vues'],
  theme: 'communaute', niveau: 'intermédiaire', duree: '7 min', avant: ['evenement', 'donnees-personnelles'],
  resume: 'Tu sauras mesurer ce qui est utilisé sur un site sans suivre les personnes.',
  html: String.raw`
<p>Quelles pages sont lues ? Ce nouveau bouton sert-il à quelque chose ? Pour le savoir, un site compte. Mais compter des <b>visites</b> n’oblige pas à suivre des <b>personnes</b>.</p>
<div class="analogie"><p>À l’entrée d’un musée, un compteur note chaque passage. Il n’a besoin ni de ton nom ni de ta photo.</p></div>
<h2>Compter des actions</h2>
<p>On donne un nom à ce qu’on veut mesurer, directement dans la page :</p>
<pre>&lt;button data-action="partage"&gt;Partager&lt;/button&gt;</pre>
<p>Un attribut qui commence par <code>data-</code> est une étiquette libre, lue par JavaScript avec <code>dataset</code>. Un petit script écoute les clics et ajoute 1 au compteur de ce nom.</p>
<h2>Ce qu’on ne fait pas</h2>
<ul><li>Pas de numéro qui suit quelqu’un d’un site à l’autre ;</li><li>jamais d’adresse e-mail ni de pseudo dans un événement ;</li><li>rien tant qu’on développe, pour ne pas compter ses propres essais.</li></ul>
<h2>Faut-il un bandeau ?</h2>
<p>Cela dépend du pays, de l’outil et de son réglage. Beaucoup d’outils de mesure demandent un accord avant de commencer. Vérifie les règles officielles, et explique toujours ta mesure dans la page de confidentialité.</p>
<p>Enfin, si la mesure échoue, la page doit marcher quand même.</p>`,
  ateliers: [
    { id: 'compter', type: 'page', titre: 'Compter les clics', consigne: '<p>Chaque bouton porte une étiquette <code>data-action</code>. Au clic, ajoute 1 au compteur du même nom dans <code>compte</code>.</p>', indice: 'Le nom est dans <code>bouton.dataset.action</code>. Écris <code>const nom = bouton.dataset.action;</code> puis <code>compte[nom] = compte[nom] + 1;</code>', depart: '<button data-action="partage">Partager</button>\n<button data-action="favori">Ajouter aux favoris</button>\n<p id="bilan"></p>\n\n<script>\nconst compte = { partage: 0, favori: 0 };\n\ndocument.querySelectorAll("button").forEach((bouton) => {\n  bouton.addEventListener("click", () => {\n    // À compléter\n    document.querySelector("#bilan").textContent = JSON.stringify(compte);\n  });\n});\n</script>', solution: '<button data-action="partage">Partager</button>\n<button data-action="favori">Ajouter aux favoris</button>\n<p id="bilan"></p>\n\n<script>\nconst compte = { partage: 0, favori: 0 };\n\ndocument.querySelectorAll("button").forEach((bouton) => {\n  bouton.addEventListener("click", () => {\n    const nom = bouton.dataset.action;\n    compte[nom] = compte[nom] + 1;\n    document.querySelector("#bilan").textContent = JSON.stringify(compte);\n  });\n});\n</script>', attendu: { tests: [{ expression: '(() => { const b = document.querySelectorAll("button"); b[0].click(); b[0].click(); b[1].click(); return document.querySelector("#bilan").textContent; })()', vaut: '{"partage":2,"favori":1}', message: 'Deux partages et un favori devraient être comptés.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Tout mesurer.</b> Cent chiffres que personne ne lit ne servent à rien. Choisis une question, puis mesure.</li>
<li><b>Conclure trop vite.</b> Une page peu vue est peut-être seulement mal placée.</li></ul>`,
  questions: [
    { id: 'cookie', q: 'On peut compter les pages vues sans identifier les visiteurs.', vf: true, explication: 'Un simple compteur suffit.' },
    { id: 'contenu', q: 'Que ne faut-il jamais mettre dans un événement ?', choix: ['Le nom du bouton', 'L’adresse e-mail du membre', 'La date'], bonne: 1, explication: 'C’est une donnée personnelle, inutile pour compter.' },
    { id: 'soi', q: 'Pourquoi ne pas mesurer pendant le développement ?', choix: ['Tes propres essais fausseraient les chiffres', 'C’est interdit', 'Le site serait trop lent'], bonne: 0, explication: 'Tu recharges la même page cent fois par jour.' }
  ],
  retenir: ['On compte des actions, pas des personnes.', 'Aucune donnée personnelle dans un événement.', 'La mesure ne doit jamais empêcher la page de marcher.']
});
