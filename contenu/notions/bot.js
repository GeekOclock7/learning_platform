COURS.registre.notion({
  id: 'bot', titre: 'Les bots', synonymes: ['bot', 'webhook', 'robot'],
  theme: 'services', niveau: 'débutant', duree: '7 min', avant: ['api', 'jeton-acces'],
  resume: 'Tu sauras comment un programme envoie des messages et répond à des commandes dans une messagerie.',
  html: String.raw`
<p>Un <b>bot</b> est un compte piloté par un programme. Dans une messagerie comme Discord ou Telegram, il peut envoyer des alertes, répondre à une commande ou réagir à un bouton.</p>
<div class="analogie"><p>C’est un employé au guichet, qui suit une consigne précise : « si on te demande l’horaire, réponds ceci ». Hors de sa consigne, il ne sait rien faire.</p></div>
<h2>Deux façons d’envoyer un message dans Discord</h2>
<table><tr><th></th><th>Webhook</th><th>Bot</th></tr><tr><td>C’est…</td><td>une adresse web secrète</td><td>un compte avec un jeton</td></tr><tr><td>Il peut…</td><td>seulement envoyer</td><td>envoyer, écouter, répondre</td></tr><tr><td>Pour…</td><td>une simple alerte</td><td>des commandes et des boutons</td></tr></table>
<p>Le mot <i>webhook</i> change un peu de sens selon les services : c’est toujours une adresse qu’un programme appelle pour en prévenir un autre. Chez certains, c’est ton programme qui est prévenu.</p>
<h2>Comment il réagit</h2>
<p>Le programme reste connecté à la messagerie. Quand quelqu’un tape <code>/meteo Lyon</code>, la messagerie le prévient, et il lance la fonction prévue. Tu connais déjà ce principe : c’est celui d’un bouton qui attend un clic.</p>
<h2>Demander le minimum</h2>
<p>À la création d’un bot, on choisit ses <b>permissions</b>. S’il envoie seulement des messages, il n’a pas besoin de pouvoir en supprimer. Moins il a de droits, moins une erreur ou un vol de jeton fait de dégâts.</p>`,
  ateliers: [{ id: 'commande', type: 'javascript', titre: 'Répondre à une commande', consigne: '<p>Le bot connaît <code>/bonjour</code>. Ajoute la commande <code>/aide</code>, qui répond <code>Commandes : /bonjour, /aide</code>. Pour tout autre message, il ne répond rien (<code>null</code>).</p>',
    indice: 'Ajoute un deuxième <code>if</code>, sur le modèle du premier, avant <code>return null</code>.',
    depart: 'function repondre(message) {\n  if (message === "/bonjour") {\n    return "Bonjour !";\n  }\n  return null;\n}\n\nconsole.log(repondre("/aide"));', solution: 'function repondre(message) {\n  if (message === "/bonjour") {\n    return "Bonjour !";\n  }\n  if (message === "/aide") {\n    return "Commandes : /bonjour, /aide";\n  }\n  return null;\n}\n\nconsole.log(repondre("/aide"));',
    attendu: { tests: [{ expression: 'repondre("/aide")', vaut: 'Commandes : /bonjour, /aide', message: 'La réponse à /aide n’est pas encore la bonne.' }, { expression: 'repondre("/bonjour")', vaut: 'Bonjour !', message: '/bonjour doit continuer à marcher.' }, { expression: 'repondre("salut tout le monde")', vaut: null, message: 'Le bot ne doit pas répondre aux messages ordinaires.' }] } }],
  pieges: String.raw`<ul><li><b>Lancer deux copies du programme.</b> Le bot est connecté deux fois et chaque alerte arrive en double.</li>
<li><b>Ne pas vérifier qui clique.</b> Une action importante doit contrôler les droits de la personne, pas seulement afficher le bouton.</li></ul>`,
  questions: [
    { id: 'webhook', q: 'Tu veux seulement recevoir une alerte dans un salon Discord. Le plus simple est…', choix: ['un webhook', 'un bot avec tous les droits', 'un nouveau site'], bonne: 0, explication: 'Il sert uniquement à envoyer, et cela suffit ici.' },
    { id: 'double', q: 'Chaque alerte arrive deux fois. La cause la plus probable ?', choix: ['La messagerie est en panne', 'Le programme tourne en deux exemplaires', 'Le jeton est périmé'], bonne: 1, explication: 'Les deux copies sont connectées et envoient chacune le message.' },
    { id: 'droits', q: 'Il faut donner tous les droits à un bot, pour être tranquille.', vf: false, explication: 'Donne seulement ce dont il a besoin : c’est le principe du moindre droit.' }
  ],
  retenir: ['Un bot est un compte piloté par un programme.', 'Dans Discord, un webhook envoie ; un bot envoie et répond.', 'Donne-lui le minimum de droits.']
});
