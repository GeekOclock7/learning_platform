COURS.registre.notion({
  id: 'entetes-securite', titre: 'Donner des consignes au navigateur', synonymes: ['en-têtes de sécurité', 'CSP', 'Content-Security-Policy', 'HSTS', 'clickjacking'],
  theme: 'securite', niveau: 'avancé', duree: '9 min', avant: ['injection', 'http'],
  resume: 'Tu sauras à quoi servent les en-têtes de sécurité, et lire une liste de sources autorisées.',
  html: String.raw`
<p>Avec chaque réponse, un serveur envoie des <b>en-têtes</b> : de petites informations que le visiteur ne voit pas. Certains sont des consignes de sécurité. C’est le navigateur qui les applique.</p>
<div class="analogie"><p>Le directeur d’un hôtel laisse une note à la réception : « aucun livreur inconnu dans les étages ». Si quelqu’un entre par erreur, il sera arrêté plus loin.</p></div>
<h2>La liste des invités : la CSP</h2>
<p>La <b>Content-Security-Policy</b>, ou <b>CSP</b>, dit d’où la page a le droit de charger chaque chose. Tout le reste est refusé.</p>
<pre>Content-Security-Policy: default-src 'self'; img-src 'self' https://images.exemple.fr</pre>
<ul><li><code>default-src 'self'</code> : par défaut, seulement ce site ;</li><li><code>img-src</code> : pour les images, ce site et une adresse de plus ;</li><li><code>script-src</code> fait la même chose pour les scripts. S’il manque, comme ici, c’est <code>default-src</code> qui compte.</li></ul>
<p>Si un attaquant réussit à glisser un script venu d’ailleurs, le navigateur ne le charge pas. La CSP est donc une <b>deuxième barrière</b>, derrière l’échappement des textes.</p>
<h2>D’autres consignes utiles</h2>
<table><tr><th>En-tête</th><th>Ce qu’il évite</th></tr><tr><td><code>X-Frame-Options: DENY</code></td><td>qu’un autre site affiche le tien dans un cadre invisible, pour piéger les clics</td></tr><tr><td><code>X-Content-Type-Options: nosniff</code></td><td>que le navigateur devine le type d’un fichier et exécute un faux texte</td></tr><tr><td><code>Strict-Transport-Security</code></td><td>un retour en HTTP, sans chiffrement</td></tr><tr><td><code>Referrer-Policy</code></td><td>de dire aux autres sites quelle page tu lisais</td></tr><tr><td><code>Permissions-Policy</code></td><td>l’usage de la caméra ou du micro sans raison</td></tr></table>`,
  ateliers: [
    { id: 'liste', type: 'javascript', titre: 'Appliquer la liste', consigne: '<p>Joue le rôle du navigateur. <code>autorise</code> doit dire si l’adresse d’un script commence par l’une des sources permises.</p>', indice: '<code>return sources.some(s =&gt; adresse.startsWith(s));</code> : <code>some</code> répond vrai si au moins un élément convient.', depart: 'const sources = ["https://exemple.fr/", "https://images.exemple.fr/"];\n\nfunction autorise(adresse) {\n  return true;\n}\n\nconsole.log(autorise("https://exemple.fr/menu.js"));\nconsole.log(autorise("https://inconnu.example/piege.js"));', solution: 'const sources = ["https://exemple.fr/", "https://images.exemple.fr/"];\n\nfunction autorise(adresse) {\n  return sources.some(s => adresse.startsWith(s));\n}\n\nconsole.log(autorise("https://exemple.fr/menu.js"));\nconsole.log(autorise("https://inconnu.example/piege.js"));', attendu: { tests: [{ expression: 'autorise("https://exemple.fr/menu.js")', vaut: true, message: 'Un script du site devrait être accepté.' }, { expression: 'autorise("https://inconnu.example/piege.js")', vaut: false, message: 'Un script d’un site inconnu devrait être refusé.' }, { expression: 'autorise("https://exemple.fr.inconnu.example/x.js")', vaut: false, message: 'Attention aux adresses qui imitent le début du nom.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Tout autoriser pour que « ça marche ».</b> Une CSP qui accepte n’importe quelle source ne protège plus de rien.</li>
<li><b>Installer une CSP stricte d’un coup.</b> Elle peut bloquer tes propres scripts. Il existe un mode qui signale sans bloquer, pour essayer d’abord.</li></ul>`,
  questions: [
    { id: 'qui', q: 'Qui applique ces consignes ?', choix: ['Le serveur', 'Le navigateur du visiteur', 'Le disque'], bonne: 1, explication: 'Le serveur les envoie, le navigateur les respecte.' },
    { id: 'csp', q: 'Avec <code>script-src \'self\'</code>, un script venu d’un autre site est…', choix: ['refusé', 'chargé plus lentement', 'affiché comme du texte'], bonne: 0, explication: '<code>\'self\'</code> désigne le site lui-même, et rien d’autre.' },
    { id: 'suffit', q: 'Avec une CSP, il n’est plus utile d’échapper les textes des visiteurs.', vf: false, explication: 'C’est une deuxième barrière. On garde toujours la première.' }
  ],
  retenir: ['Le serveur envoie des consignes, le navigateur les applique.', 'La CSP liste les sources autorisées.', 'Elle complète les autres protections, sans les remplacer.']
});
