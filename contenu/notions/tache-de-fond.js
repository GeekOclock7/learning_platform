COURS.registre.notion({
  id: 'tache-de-fond', titre: 'Les tâches de fond', synonymes: ['cron', 'tâche planifiée', 'setInterval'],
  theme: 'services', niveau: 'débutant', duree: '8 min', avant: ['asynchrone', 'nodejs'],
  resume: 'Tu sauras faire travailler un programme tout seul, à intervalles réguliers, sans l’épuiser.',
  html: String.raw`
<p>Envoyer un rappel chaque matin, vérifier un prix toutes les heures : personne ne veut cliquer pour cela. Une <b>tâche de fond</b> est un travail que le programme fait tout seul.</p>
<div class="analogie"><p>Un veilleur de nuit fait sa ronde toutes les heures. Personne ne le lui demande à chaque fois : il suit son horaire.</p></div>
<h2>À intervalle régulier</h2>
<pre>setInterval(verifierPrix, 60000);</pre>
<p>Dans Node.js, cette ligne lance <code>verifierPrix</code> toutes les 60 000 <b>millisecondes</b>, donc toutes les minutes. Il y a 1 000 millisecondes dans une seconde.</p>
<h2>À heure fixe</h2>
<p>Pour « tous les jours à 5 h », on confie plutôt la tâche au système : un <i>timer</i> ou <i>cron</i> sous Linux, le Planificateur de tâches sous Windows. Elle est lancée même si le programme principal est arrêté.</p>
<h2>Trois bonnes habitudes</h2>
<ul><li><b>De petites étapes.</b> Vérifier un produit à chaque passage, plutôt que mille d’un coup.</li><li><b>Pas deux en même temps.</b> Si la précédente n’est pas finie, on passe son tour. On utilise pour cela un <b>verrou</b>, comme le loquet d’une porte occupée.</li>
<li><b>Laisser une trace.</b> Noter l’heure du dernier passage et les erreurs. Une tâche de fond qui s’arrête ne prévient personne.</li></ul>
<h2>Lire une ligne cron</h2>
<p>Sous Linux, une ligne <b>cron</b> a cinq cases, puis la commande : minute, heure, jour du mois, mois, jour de la semaine. Une étoile veut dire « n’importe lequel ».</p>
<pre>30 3 * * *      tous les jours à 3 h 30
*/15 * * * *    toutes les 15 minutes
0 9 * * 1       le lundi à 9 h</pre>
<p>L’heure est celle du serveur, qui peut être réglé sur un autre fuseau que le tien.</p>`,
  ateliers: [{ id: 'verrou', type: 'javascript', titre: 'Ne pas travailler deux fois en même temps', consigne: '<p>Ajoute une condition au début de <code>passer</code> : si <code>occupe</code> est vrai, la fonction doit renvoyer <code>"je passe mon tour"</code>.</p>',
    indice: 'Au tout début de la fonction : <code>if (occupe) { return "je passe mon tour"; }</code>',
    depart: 'let occupe = false;\n\nfunction passer() {\n  occupe = true;\n  return "je travaille";\n}\n\nconst premier = passer();\nconst deuxieme = passer();\nconsole.log(premier, "/", deuxieme);', solution: 'let occupe = false;\n\nfunction passer() {\n  if (occupe) { return "je passe mon tour"; }\n  occupe = true;\n  return "je travaille";\n}\n\nconst premier = passer();\nconst deuxieme = passer();\nconsole.log(premier, "/", deuxieme);',
    attendu: { tests: [{ expression: 'premier', vaut: 'je travaille', message: 'Le premier passage doit travailler.' }, { expression: 'deuxieme', vaut: 'je passe mon tour', message: 'Le deuxième passage devrait attendre : le premier n’est pas fini.' }] }, bravo: 'Dans un vrai programme, on remettrait occupe à false à la fin du travail.' }],
  pieges: String.raw`<ul><li><b>Oublier de rendre le verrou après une erreur.</b> La tâche croit alors que quelqu’un travaille encore, et ne repart jamais.</li>
<li><b>Interroger un site trop souvent.</b> Tu risques d’être bloqué. Respecte ses limites et ses règles.</li></ul>`,
  questions: [
    { id: 'ms', q: 'Que fait <code>setInterval(agir, 5000)</code> ?', choix: ['Lance <code>agir</code> 5 000 fois', 'Lance <code>agir</code> toutes les 5 secondes', 'Attend 5 heures'], bonne: 1, explication: '5 000 millisecondes font 5 secondes.' },
    { id: 'heure', q: 'Pour une sauvegarde chaque nuit à 4 h, le plus adapté est…', choix: ['un bouton', 'une tâche planifiée du système', 'une boucle infinie'], bonne: 1, explication: 'Le système la lance à l’heure dite, sans dépendre du programme.' },
    { id: 'role-verrou', q: 'À quoi sert un verrou ?', choix: ['À éviter deux passages en même temps', 'À cacher la tâche', 'À la rendre plus rapide'], bonne: 0, explication: 'Le deuxième voit que la place est prise et passe son tour.' }
  ],
  retenir: ['Une tâche de fond travaille sans qu’on clique.', 'De petites étapes, une seule à la fois.', 'Garde une trace de chaque passage.']
});
