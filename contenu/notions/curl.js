COURS.registre.notion({
  id: 'curl', titre: 'Parler HTTP depuis le terminal', synonymes: ['curl', 'requête en ligne de commande', 'wget'],
  theme: 'web', niveau: 'intermédiaire', duree: '7 min', avant: ['http', 'lire-commande'],
  resume: 'Tu sauras envoyer une demande à un site sans navigateur, et lire sa réponse.',
  html: String.raw`
<p>Un navigateur envoie des demandes HTTP et affiche joliment la réponse. <b>curl</b> fait la même chose dans le terminal, et montre la réponse brute. C’est l’outil idéal pour vérifier un serveur.</p>
<pre>curl http://localhost:3000</pre>
<p>Cette ligne demande la page d’accueil du site qui tourne sur ta machine, et affiche ce qu’il répond.</p>
<h2>Les options utiles</h2>
<table><tr><th>Option</th><th>Effet</th></tr><tr><td><code>-i</code></td><td>affiche aussi le code et les en-têtes de la réponse</td></tr><tr><td><code>-s</code></td><td>silencieux : sans barre de progression</td></tr><tr><td><code>-o fichier</code></td><td>enregistre la réponse dans un fichier</td></tr><tr><td><code>-L</code></td><td>suit les redirections</td></tr><tr><td><code>-X POST -d '…'</code></td><td>envoie des données</td></tr></table>
<h2>Juste le code</h2>
<pre>curl -s -o /dev/null -w '%{http_code}' https://exemple.fr/</pre>
<p><code>/dev/null</code> est une poubelle : le contenu y est jeté. <code>-w</code> affiche seulement le code, par exemple <code>200</code>. Un script de surveillance n’a besoin de rien d’autre.</p>`,
  ateliers: [
    { id: 'verifier', type: 'terminal', systeme: 'linux', titre: 'Le site répond-il ?', consigne: '<p>Un site tourne sur cette machine, sur le port 3000. Demande-lui sa page d’accueil avec curl.</p>', indice: '<code>curl http://localhost:3000</code>', machine: { services: { site: { etat: 'active', port: 3000, reponse: 'Bienvenue sur le site', journal: ['Service démarré'] } } }, solution: ['curl http://localhost:3000'], attendu: [{ affiche: 'Bienvenue sur le site' }], bravo: 'C’est le premier contrôle à faire quand un site semble en panne.' }
  ],
  pieges: String.raw`<ul><li><b>Coller <code>curl … | bash</code> sans réfléchir.</b> Cette ligne télécharge un script et l’exécute aussitôt, sans que tu le lises. Télécharge-le d’abord, lis-le, puis lance-le.</li>
<li><b>Mettre un secret dans la ligne de commande.</b> Il reste dans l’historique du terminal.</li></ul>`,
  questions: [
    { id: 'quoi', q: 'Que fait <code>curl http://localhost:3000</code> ?', choix: ['Il demande la page et affiche la réponse', 'Il installe un site', 'Il arrête le serveur'], bonne: 0, explication: 'C’est un navigateur sans fenêtre.' },
    { id: 'code', q: 'Quelle option montre le code de la réponse et les en-têtes ?', choix: ['<code>-o</code>', '<code>-i</code>', '<code>-L</code>'], bonne: 1, explication: 'Pratique pour voir un <code>404</code> ou un <code>302</code>.' },
    { id: 'tube', q: 'Pourquoi se méfier de <code>curl adresse | bash</code> ?', choix: ['C’est lent', 'Le fichier est trop gros', 'Le script s’exécute sans que tu l’aies lu'], bonne: 2, explication: 'Lis toujours avant d’exécuter.' }
  ],
  retenir: ['curl envoie une demande HTTP depuis le terminal.', '<code>-i</code> montre le code et les en-têtes.', 'Lis un script avant de l’exécuter.']
});
