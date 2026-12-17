COURS.registre.chapitre({
  id: 'acces', projet: 'pokebot', titre: 'Être visible depuis Internet',
  resume: 'Tu sauras comment on ouvre PokéBot depuis un téléphone en 4G, alors qu’il est derrière une box.',
  notions: ['proxy-tunnel', 'nom-de-domaine', 'adresse-ip', 'http'],
  exemples: {
    'proxy-tunnel': { section: 'le-chemin-d-une-visite', texte: 'un tunnel Cloudflare, sans ouvrir la box.' },
    'nom-de-domaine': { section: 'une-adresse-qui-ne-change-pas', texte: 'un sous-domaine qui reste le même quand la machine change.' },
    'adresse-ip': { section: 'retrouver-le-vrai-visiteur', texte: 'toutes les visites semblaient venir de la machine elle-même.' },
    http: { section: 'lire-le-code-d-erreur', texte: '502 ou 530 : deux pannes différentes, deux endroits où chercher.' }
  },
  html: String.raw`
<h2>Le chemin d’une visite</h2>
<pre>Téléphone
   │  https://bot.exemple.fr
   ▼
Cloudflare (l’intermédiaire)
   │  par le tunnel
   ▼
cloudflared, sur la machine du site
   │  http://localhost:3333
   ▼
PokéBot</pre>
<p><code>cloudflared</code> est un petit programme installé à côté de PokéBot. Il appelle Cloudflare et garde la ligne ouverte. Les visites arrivent par cette ligne. Aucun port n’est ouvert sur la box, et l’adresse de la maison n’apparaît nulle part.</p>
<p>Un jeton secret prouve que cette machine a le droit de servir ce tunnel. Il se protège comme un mot de passe : avec lui, quelqu’un pourrait brancher sa propre machine à ta place.</p>
<h2>Une adresse qui ne change pas</h2>
<p>La première version utilisait un lien gratuit qui changeait à chaque redémarrage. Il fallait le retrouver chaque fois. Le projet a ensuite utilisé un sous-domaine, relié au tunnel dans le DNS. Si le site change de machine, il suffit d’y installer le tunnel : l’adresse reste la même.</p>
<h2>Retrouver le vrai visiteur</h2>
<p>Pour PokéBot, toutes les visites viennent de <code>cloudflared</code>, donc de <code>localhost</code>. C’est gênant : pour limiter les essais de connexion, il faut distinguer les visiteurs.</p>
<p>Cloudflare ajoute donc à chaque demande l’adresse d’origine, dans un en-tête. Le serveur l’utilise seulement s’il sait qu’il est derrière un intermédiaire :</p>
<pre>if (BEHIND_PROXY) app.set('trust proxy', 1);</pre>
<p>Pourquoi cette condition ? Sans intermédiaire, n’importe qui pourrait écrire cet en-tête lui-même et se faire passer pour un autre.</p>
<h2>Une copie trop fidèle</h2>
<p>Cloudflare garde des copies des fichiers pour les servir plus vite. Un jour, après une mise à jour, il a continué à donner l’ancien JavaScript, et une partie du site ne marchait plus. C’est ce qui a fait naître les empreintes dans les adresses, vues dans <a href="#/projet/pokebot/interface">L’interface du site</a>.</p>
<h2>Lire le code d’erreur</h2>
<table><tr><th>Code</th><th>Sens</th><th>Où chercher</th></tr><tr><td><code>502</code></td><td>le tunnel marche, PokéBot ne répond pas</td><td>le service du site</td></tr><tr><td><code>530</code></td><td>Cloudflare ne joint plus la machine</td><td>le tunnel, ou la machine éteinte</td></tr></table>`,
  ateliers: [{ id: 'diagnostic', type: 'javascript', titre: 'Traduire un code d’erreur', consigne: '<p>Complète <code>piste</code> : <code>502</code> renvoie <code>"regarder le site"</code>, <code>530</code> renvoie <code>"regarder le tunnel"</code>, et tout autre code renvoie <code>"autre problème"</code>.</p>', indice: 'Deux conditions avec <code>===</code>, puis un dernier <code>return</code>.',
    depart: 'function piste(code) {\n  return "autre problème";\n}\n\nconsole.log(piste(502));\nconsole.log(piste(530));', solution: 'function piste(code) {\n  if (code === 502) { return "regarder le site"; }\n  if (code === 530) { return "regarder le tunnel"; }\n  return "autre problème";\n}\n\nconsole.log(piste(502));\nconsole.log(piste(530));',
    attendu: { tests: [{ expression: 'piste(502)', vaut: 'regarder le site', message: '502 : le tunnel marche, c’est le site qui ne répond pas.' }, { expression: 'piste(530)', vaut: 'regarder le tunnel', message: '530 : Cloudflare ne joint plus la machine.' }, { expression: 'piste(404)', vaut: 'autre problème', message: 'Les autres codes doivent donner « autre problème ».' }] } }],
  questions: [
    { id: 'box', q: 'Pourquoi n’a-t-on rien réglé sur la box ?', choix: ['La connexion part de la machine du site', 'La box est en panne', 'Cloudflare possède la box'], bonne: 0, explication: 'La box laisse sortir les connexions : le tunnel en est une.' },
    { id: 'croire', q: 'Pourquoi ne pas toujours croire l’en-tête qui donne l’adresse du visiteur ?', choix: ['Il est trop long', 'Sans intermédiaire, un visiteur peut l’inventer', 'Il est en anglais'], bonne: 1, explication: 'On le croit seulement quand il vient d’un intermédiaire connu.' },
    { id: 'c530', q: 'Le site affiche 530. Que vérifies-tu d’abord ?', choix: ['Que la machine est allumée et que le tunnel tourne', 'Le mot de passe', 'La couleur du thème'], bonne: 0, explication: 'Cloudflare n’arrive plus à joindre la machine.' }
  ]
});
