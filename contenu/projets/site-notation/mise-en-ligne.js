COURS.registre.chapitre({
  id: 'mise-en-ligne', projet: 'site-notation', titre: 'La mise en ligne',
  resume: 'Tu sauras mettre à jour un site d’un double-clic, sans le couper.',
  notions: ['louer-serveur', 'deploiement', 'script', 'pare-feu', 'service'],
  exemples: {
    'louer-serveur': { section: 'un-serveur-prepare-une-fois', texte: 'un script qui règle tout, et qu’on peut relancer.' },
    'deploiement': { section: 'cinq-garde-fous', texte: 'le pire cas : rien n’a changé.' },
    'script': { section: 'd-un-double-clic', texte: 'de longues commandes cachées derrière un nom clair.' },
    'pare-feu': { section: 'un-serveur-prepare-une-fois', texte: 'une machine sans aucun port web ouvert.' },
    'service': { section: 'un-programme-bien-enferme', texte: 'un site qui ne peut pas modifier le reste du système.' }
  },
  html: String.raw`
<div class="note"><p>Ce chapitre explique la méthode. Les détails propres au vrai serveur ne sont pas donnés.</p></div>
<h2>Un serveur préparé une fois</h2>
<p>Le site tourne sur un serveur loué, sous Linux. Un script l’a préparé : mises à jour de sécurité, compte réservé au site, connexion par clé, pare-feu. On peut le relancer sans danger : ce qui est déjà fait n’est pas refait.</p>
<p>Les visiteurs passent par un <b>tunnel</b>. Le site n’écoute que sur <code>127.0.0.1</code>, la machine elle-même. Aucun port web n’est donc ouvert sur Internet.</p>
<h2>Un programme bien enfermé</h2>
<p>Le site est un service : il démarre avec la machine et repart s’il tombe. Sa description le limite aussi :</p>
<pre>Restart=always
NoNewPrivileges=true
ProtectSystem=strict</pre>
<p>Il ne peut pas gagner de droits, et le reste du système est pour lui en lecture seule. Si quelqu’un trouvait une faille dans le site, il ne pourrait pas modifier le reste du système. Cela limite les dégâts, sans tout empêcher.</p>
<h2>Cinq garde-fous</h2>
<p>Le script de mise à jour les annonce lui-même, dans l’ordre :</p>
<ol><li>les tests sont lancés sur l’ordinateur : au premier échec, rien n’est envoyé ;</li>
<li>la nouvelle version est fabriquée <b>à côté</b> : si cela échoue, l’ancienne continue ;</li>
<li>la base est copiée juste avant le changement ;</li>
<li>l’ancienne version est gardée ;</li>
<li>après le redémarrage, le site doit répondre : sinon, l’ancienne version revient toute seule.</li></ol>
<p>Le code est copié avec <code>rsync</code>, sans jamais toucher aux données, aux sauvegardes ni aux réglages secrets. Écraser la base en mettant à jour le code serait la pire des erreurs.</p>
<h2>Revenir, et revenir du retour</h2>
<p>Un autre script échange la version en ligne et celle gardée de côté. L’idée est jolie : comme c’est un <b>échange</b>, le lancer une deuxième fois annule le retour.</p>
<h2>D’un double-clic</h2>
<p>Chaque tâche courante a son fichier <code>.bat</code>, avec un nom clair : « Mettre à jour le site en ligne », « Revenir à la version précédente ». Le fichier ne fait presque rien :</p>
<pre>@echo off
rem Envoie les modifications vers le site, sans toucher aux données.
"C:\Program Files\Git\bin\bash.exe" "%~dp0deploiement\mettre-a-jour.sh"
pause</pre>
<p>Un geste simple évite les fautes de frappe, et on le fait plus souvent.</p>`,
  ateliers: [
    { id: 'bascule', type: 'javascript', titre: 'Décider de garder ou de revenir', consigne: '<p>Complète <code>apresMiseAJour</code>. Elle reçoit le code renvoyé par le site après le redémarrage. De 200 à 399, renvoie <code>"garder"</code>. Sinon, <code>"revenir"</code>.</p>', indice: '<code>return code &gt;= 200 &amp;&amp; code &lt; 400 ? "garder" : "revenir";</code>', depart: 'function apresMiseAJour(code) {\n  return "garder";\n}\n\nconsole.log(apresMiseAJour(200), apresMiseAJour(502));', solution: 'function apresMiseAJour(code) {\n  return code >= 200 && code < 400 ? "garder" : "revenir";\n}\n\nconsole.log(apresMiseAJour(200), apresMiseAJour(502));', attendu: { tests: [{ expression: 'apresMiseAJour(200)', vaut: 'garder', message: 'Le site répond : on garde la nouvelle version.' }, { expression: 'apresMiseAJour(302)', vaut: 'garder', message: 'Une redirection est aussi une bonne réponse.' }, { expression: 'apresMiseAJour(502)', vaut: 'revenir', message: 'Le site ne répond pas : il faut revenir.' }, { expression: 'apresMiseAJour(0)', vaut: 'revenir', message: 'Sans aucune réponse (0), il faut revenir.' }] } }
  ],
  questions: [
    { id: 'cote', q: 'La fabrication de la nouvelle version échoue. Que voient les visiteurs ?', choix: ['Une page d’erreur', 'L’ancienne version, comme avant', 'Une page blanche'], bonne: 1, explication: 'Elle se fait à côté du site en marche.' },
    { id: 'deuxfois', q: 'Que se passe-t-il si on lance deux fois le retour en arrière ?', choix: ['On revient à la version la plus récente', 'Le site est effacé', 'On recule de deux versions'], bonne: 0, explication: 'C’est un échange : le deuxième annule le premier.' },
    { id: 'donnees', q: 'Une mise à jour du code ne doit jamais remplacer la base de données.', vf: true, explication: 'Elle contient tout le travail des membres.' }
  ]
});
