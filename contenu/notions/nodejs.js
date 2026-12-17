COURS.registre.notion({
  id: 'nodejs', titre: 'Node.js', synonymes: ['node', 'express', 'route'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['client-serveur', 'fonction'],
  resume: 'Tu sauras comment JavaScript peut faire fonctionner un serveur, et ce qu’est une route.',
  html: String.raw`
<p>Au départ, JavaScript ne fonctionnait que dans les navigateurs. <b>Node.js</b> est un programme qui l’exécute ailleurs. Il lui donne aussi des pouvoirs qu’une page n’a pas : lire des fichiers, écouter sur un <a href="#/notion/port">port</a>, parler à une base de données.</p>
<p>Pour lancer un programme, on tape dans un terminal :</p>
<pre>node serveur.js</pre>
<div class="analogie"><p>JavaScript est une langue. Le navigateur est un pays où on la parle, Node.js en est un autre. La langue est la même, mais on n’y fait pas les mêmes choses.</p></div>
<h2>Un petit serveur</h2>
<p>Beaucoup de projets ajoutent <b>Express</b>, du code tout prêt qui simplifie l’écriture d’un serveur :</p>
<pre>app.get("/bonjour", (demande, reponse) =&gt; {
  reponse.send("Bonjour !");
});

app.listen(3000);</pre>
<ul><li><code>app.get("/bonjour", …)</code> déclare une <b>route</b> : « quand on demande <code>/bonjour</code>, lance cette fonction » ;</li><li><code>demande</code> contient ce que veut le visiteur, <code>reponse</code> sert à lui répondre ;</li><li><code>app.listen(3000)</code> ouvre le port 3000 et attend.</li></ul>
<p>Avant d’arriver à la route, une demande peut traverser des fonctions de contrôle, appelées <b>middlewares</b>. L’une peut vérifier que le visiteur est connecté, et le refuser sinon.</p>
<h2>Un seul fil</h2>
<p>Node exécute ton code une instruction à la fois. C’est suffisant pour beaucoup de visiteurs, car un serveur passe surtout son temps à attendre. Mais un long calcul fait patienter tout le monde.</p>`,
  ateliers: [{ id: 'routes', type: 'javascript', titre: 'Choisir la bonne réponse', consigne: '<p>Cette fonction imite les routes d’un serveur : elle reçoit un chemin et renvoie un code et un texte. Ajoute la route <code>/contact</code>, qui renvoie le code <b>200</b> et le texte <b>Écris-nous</b>.</p>',
    indice: 'Copie le bloc <code>if</code> de <code>/accueil</code>, puis change le chemin et le texte.',
    depart: 'function repondre(chemin) {\n  if (chemin === "/accueil") {\n    return { code: 200, texte: "Bienvenue" };\n  }\n\n  return { code: 404, texte: "Introuvable" };\n}\n\nconsole.log(repondre("/contact"));', solution: 'function repondre(chemin) {\n  if (chemin === "/accueil") {\n    return { code: 200, texte: "Bienvenue" };\n  }\n  if (chemin === "/contact") {\n    return { code: 200, texte: "Écris-nous" };\n  }\n\n  return { code: 404, texte: "Introuvable" };\n}\n\nconsole.log(repondre("/contact"));',
    attendu: { tests: [{ expression: 'repondre("/contact")', vaut: { code: 200, texte: 'Écris-nous' }, message: '/contact devrait renvoyer le code 200 et le texte « Écris-nous ».' }, { expression: 'repondre("/rien").code', vaut: 404, message: 'Un chemin inconnu doit toujours renvoyer 404.' }] } }],
  pieges: String.raw`<ul><li><b>Modifier le code ne change pas le programme en marche.</b> Il faut en général redémarrer le serveur.</li>
<li><b>Fermer le terminal arrête souvent le serveur.</b> Pour un vrai site, on le confie à un <a href="#/notion/service">service</a>.</li></ul>`,
  questions: [
    { id: 'quoi', q: 'Node.js est…', choix: ['un nouveau langage', 'un programme qui exécute JavaScript hors du navigateur', 'une base de données'], bonne: 1, explication: 'Le langage reste JavaScript.' },
    { id: 'route', q: 'À quoi sert une route ?', choix: ['À associer une adresse demandée à une fonction', 'À accélérer le réseau', 'À chiffrer les messages'], bonne: 0, explication: 'Elle dit quoi faire quand telle adresse est demandée.' },
    { id: 'fil', q: 'Un calcul de 20 secondes dans Node fait attendre tous les visiteurs.', vf: true, explication: 'Node exécute ton code une instruction à la fois.' }
  ],
  retenir: ['Node.js exécute JavaScript hors du navigateur.', 'Une route relie une adresse à une fonction.', 'Un long calcul bloque tout le serveur.']
});
