COURS.registre.chapitre({
  id: 'communaute', projet: 'site-notation', titre: 'Commentaires, notes des joueurs et modération',
  resume: 'Tu sauras laisser parler les membres en gardant l’endroit agréable.',
  notions: ['moderation', 'validation', 'limiter-essais', 'texte', 'evolution-base'],
  exemples: {
    'moderation': { section: 'signaler-puis-decider', texte: 'des indices pour l’administrateur, jamais une sanction automatique.' },
    'validation': { section: 'un-commentaire-propre', texte: 'un texte nettoyé, puis vérifié par le serveur.' },
    'limiter-essais': { section: 'un-commentaire-propre', texte: 'un rythme limité, avec un message aimable.' },
    'texte': { section: 'la-note-des-joueurs', texte: '« 7,5 » et « 7.5 » compris de la même façon.' },
    'evolution-base': { section: 'soutenir-le-site', texte: 'une colonne ajoutée avec une valeur par défaut.' }
  },
  html: String.raw`
<div class="note"><p>Les règles précises contre les abus ne sont pas données : les connaître aiderait à les contourner.</p></div>
<h2>Un commentaire propre</h2>
<p>Seuls les membres à l’adresse confirmée peuvent commenter, et un compte tout neuf doit patienter. Le texte passe ensuite par plusieurs étapes :</p>
<ol><li>retirer les caractères invisibles et les lignes vides en trop ;</li>
<li>vérifier sa longueur ;</li>
<li>vérifier que la personne n’écrit pas trop vite ;</li>
<li>l’enregistrer comme du simple texte.</li></ol>
<p>La page montre ces règles au fur et à mesure, pour aider. Mais c’est le serveur qui décide. Quand la limite est atteinte, le message reste aimable : la plupart du temps, c’est quelqu’un d’enthousiaste, pas un robot.</p>
<h2>La note des joueurs</h2>
<p>Un membre peut noter un jeu avec la même grille que les testeurs, en plus simple. Il faut au moins trois catégories pour que sa note compte.</p>
<p>En France, on écrit « 7,5 ». JavaScript attend « 7.5 ». Le site accepte les deux et change la virgule en point. Refuser la virgule serait facile pour le programmeur, et pénible pour tout le monde.</p>
<p>La moyenne s’affiche seulement à partir de cinq membres. Avec deux avis, elle ne voudrait rien dire.</p>
<h2>Signaler, puis décider</h2>
<p>Un bouton permet de signaler un texte ou un compte, avec un motif : spam, offensant, faux, autre. On ne peut pas signaler son propre contenu.</p>
<p>L’administrateur voit aussi les inscriptions récentes, avec des <b>indices</b> quand quelque chose paraît inhabituel. Un commentaire du code précise que ce ne sont que des indices : une personne décide de suspendre ou non.</p>
<p>Chaque décision est notée dans un journal : qui, quoi, pourquoi. Il permet de s’expliquer et de corriger une erreur.</p>
<h2>Ce que voit un inconnu</h2>
<p>Les remarques détaillées des testeurs, question par question, sont réservées aux membres. Elles ne sont pas seulement cachées : elles ne sont <b>pas envoyées</b> dans la page d’un visiteur. Un texte caché par le CSS se lit en deux clics.</p>
<h2>Soutenir le site</h2>
<p>Le site n’a ni publicité ni liens d’affiliation. Un encart propose de le soutenir, mais seulement si un lien de soutien est réglé : sinon, le composant ne renvoie rien. Le lien s’ouvre avec <code>rel="noopener noreferrer"</code>, et une page « Pourquoi ? » explique l’usage de l’argent. Le clic est mesuré avec l’emplacement de l’encart, pour savoir lequel donne envie.</p><p>Un badge « Soutien » est accordé à la main par l’administrateur. Il remercie publiquement, sans donner le moindre avantage sur les notes. Il a été ajouté à la base par une migration :</p><pre>ALTER TABLE users ADD COLUMN supporter INTEGER NOT NULL DEFAULT 0</pre><p><code>DEFAULT 0</code> donne une valeur à tous les comptes existants, sans erreur.</p>`,
  ateliers: [
    { id: 'exercice-virgule', type: 'javascript', titre: 'Comprendre « 7,5 »', consigne: '<p>Complète <code>lireNote</code> : elle accepte la virgule ou le point, et renvoie <code>null</code> si la note n’est pas entre 0 et 10 par demi-points.</p>', indice: '<code>const n = Number(texte.replace(",", "."));</code> puis <code>return n &gt;= 0 &amp;&amp; n &lt;= 10 &amp;&amp; Number.isInteger(n * 2) ? n : null;</code>', depart: 'function lireNote(texte) {\n  return Number(texte);\n}\n\nconsole.log(lireNote("7,5"), lireNote("12"));', solution: 'function lireNote(texte) {\n  const n = Number(texte.replace(",", "."));\n  return n >= 0 && n <= 10 && Number.isInteger(n * 2) ? n : null;\n}\n\nconsole.log(lireNote("7,5"), lireNote("12"));', attendu: { tests: [{ expression: 'lireNote("7,5")', vaut: 7.5, message: '« 7,5 » devrait donner 7.5.' }, { expression: 'lireNote("8.5")', vaut: 8.5, message: 'Le point doit marcher aussi.' }, { expression: 'lireNote("12")', vaut: null, message: '12 dépasse 10 : il faut refuser.' }, { expression: 'lireNote("bof")', vaut: null, message: 'Un texte qui n’est pas un nombre doit être refusé.' }] } }
  ],
  questions: [
    { id: 'cinq', q: 'Pourquoi attendre cinq membres avant d’afficher leur moyenne ?', choix: ['Le calcul est long', 'Avec deux avis, elle ne voudrait rien dire', 'Pour économiser la base'], bonne: 1, explication: 'Le site préfère ne rien dire plutôt que tromper.' },
    { id: 'virgule', q: 'Un membre écrit « 7,5 ». Que fait le site ?', choix: ['Il comprend 7 et demi', 'Il refuse', 'Il compte 75'], bonne: 0, explication: 'La virgule est changée en point.' },
    { id: 'decide', q: 'Un compte qui paraît inhabituel est supprimé automatiquement.', vf: false, explication: 'Le programme signale, une personne décide.' },
    { id: 'soutien-lien', q: 'Que voit-on si aucun lien de soutien n’est réglé ?', choix: ['Un message d’erreur', 'Rien : l’encart ne s’affiche pas', 'Un lien vide'], bonne: 1, explication: 'Le composant renvoie <code>null</code>.' },
    { id: 'soutien-badge', q: 'Pourquoi <code>DEFAULT 0</code> dans la migration ?', choix: ['Pour que tous les comptes existants reçoivent une valeur', 'Pour cacher la colonne', 'Pour accélérer la base'], bonne: 0, explication: 'Aucun compte n’a le badge au départ.' }
  ]
});
