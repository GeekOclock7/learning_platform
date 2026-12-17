COURS.registre.chapitre({
  id: 'sauvegardes', projet: 'site-notation', titre: 'Sauvegarder et surveiller',
  resume: 'Tu sauras garder trois copies sûres et être prévenu d’une panne en quelques minutes.',
  notions: ['sauvegarde', 'surveillance', 'tache-de-fond', 'ecritures-simultanees'],
  exemples: {
    'sauvegarde': { section: 'trois-copies-deux-lieux', texte: 'la règle 3-2-1, appliquée pour de vrai.' },
    'surveillance': { section: 'un-gardien-a-la-maison', texte: 'une petite machine qui ouvre le site régulièrement.' },
    'tache-de-fond': { section: 'trois-copies-deux-lieux', texte: 'une copie la nuit, une autre le soir.' },
    'ecritures-simultanees': { section: 'une-copie-verifiee-ou-rien', texte: 'un fichier gardé seulement si la base répond ok.' }
  },
  html: String.raw`
<h2>Trois copies, deux lieux</h2>
<ol><li>Chaque nuit, le serveur copie sa base et garde les 30 derniers jours.</li>
<li>Chaque soir, l’ordinateur de l’administrateur récupère une copie fraîche. S’il était éteint, il se rattrape au démarrage suivant.</li>
<li>Une troisième copie peut aller sur un autre disque.</li></ol>
<p>Une quatrième est faite juste avant chaque mise à jour. Si le serveur disparaissait, le site pourrait renaître ailleurs, avec un jour de retard au plus.</p>
<h2>Une copie vérifiée, ou rien</h2>
<p>Voici l’idée du script de nuit :</p>
<pre>sqlite3 "$DB" ".backup '$OUT.tmp'"
[ "$(sqlite3 "$OUT.tmp" 'pragma integrity_check')" = ok ] &amp;&amp; mv "$OUT.tmp" "$OUT"</pre>
<p>La copie porte d’abord un nom provisoire. SQLite la contrôle. Si la réponse est <code>ok</code>, et seulement dans ce cas, elle reçoit son vrai nom. <code>&amp;&amp;</code> veut dire « et si cela a réussi, alors ».</p>
<p>On ne peut donc pas confondre une copie ratée avec une bonne. L’astuce du nom provisoire sert partout où un fichier à moitié écrit serait dangereux.</p>
<h2>Un gardien à la maison</h2>
<p>Un petit ordinateur, chez l’administrateur, ouvre régulièrement la page d’accueil. Il n’est pas sur le serveur : il voit le site comme un visiteur.</p>
<ul><li>Un échec isolé ne compte pas. S’il se confirme, un message part vers l’administrateur.</li>
<li>Le message donne une piste, selon le code reçu : serveur injoignable, ou site arrêté.</li>
<li>Si la panne dure, un rappel arrive de temps en temps, pas à chaque vérification.</li>
<li>Au retour, un message donne la durée de la panne.</li></ul>
<p>Avant d’accuser le site, le gardien vérifie <b>sa propre</b> connexion. Si elle est coupée, il ne compte rien.</p>`,
  ateliers: [
    { id: 'alerter', type: 'javascript', titre: 'Le gardien', consigne: '<p>Une règle d’exemple, choisie pour le cours. On reçoit une suite de codes. Complète la boucle : écris <code>"ALERTE"</code> au <b>2e</b> échec de suite, et <code>"REVENU"</code> quand le site répond de nouveau, une seule fois chacun.</p>', indice: 'Quand le site répond : <code>if (enPanne) { messages.push("REVENU"); } echecs = 0; enPanne = false;</code>. Sinon : <code>echecs++; if (echecs === 2) { messages.push("ALERTE"); enPanne = true; }</code>', depart: 'function surveiller(codes) {\n  let echecs = 0, enPanne = false;\n  const messages = [];\n  for (const code of codes) {\n    if (code === 200) {\n      // Le site répond\n    } else {\n      // Le site ne répond pas\n    }\n  }\n  return messages;\n}\n\nconsole.log(surveiller([200, 503, 200, 503, 503, 503, 200]));', solution: 'function surveiller(codes) {\n  let echecs = 0, enPanne = false;\n  const messages = [];\n  for (const code of codes) {\n    if (code === 200) {\n      if (enPanne) { messages.push("REVENU"); }\n      echecs = 0;\n      enPanne = false;\n    } else {\n      echecs++;\n      if (echecs === 2) { messages.push("ALERTE"); enPanne = true; }\n    }\n  }\n  return messages;\n}\n\nconsole.log(surveiller([200, 503, 200, 503, 503, 503, 200]));', attendu: { tests: [{ expression: 'surveiller([200, 503, 200, 503, 503, 503, 200]).join()', vaut: 'ALERTE,REVENU', message: 'On attend une alerte, puis un retour.' }, { expression: 'surveiller([200, 503, 200]).length', vaut: 0, message: 'Un échec isolé ne doit rien envoyer.' }, { expression: 'surveiller([503, 503, 503, 503]).join()', vaut: 'ALERTE', message: 'Pendant une longue panne, une seule alerte.' }] } }
  ],
  questions: [
    { id: 'verifiee', q: 'Pourquoi donner d’abord un nom provisoire à la copie ?', choix: ['Pour ne garder que les copies vérifiées', 'Pour gagner de la place', 'Pour la cacher'], bonne: 0, explication: 'Elle reçoit son vrai nom seulement si le contrôle réussit.' },
    { id: 'ailleurs', q: 'Pourquoi récupérer une copie sur un autre ordinateur ?', choix: ['Le serveur est trop lent', 'Si le serveur disparaît, ses copies disparaissent aussi', 'Pour la lire plus vite'], bonne: 1, explication: 'Une sauvegarde doit vivre ailleurs que l’original.' },
    { id: 'isole', q: 'Le gardien envoie une alerte dès le premier échec.', vf: false, explication: 'Il attend une confirmation, pour éviter les fausses alertes.' }
  ]
});
