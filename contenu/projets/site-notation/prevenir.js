COURS.registre.chapitre({
  id: 'prevenir', projet: 'site-notation', titre: 'Notifications et lettre d’information',
  resume: 'Tu sauras prévenir les membres au bon endroit, au bon rythme.',
  notions: ['notifications-accord', 'envoi-emails', 'jeton-signe', 'validation', 'demandes-piegees'],
  exemples: {
    'notifications-accord': { section: 'la-cloche-ou-l-e-mail', texte: 'un « j’aime » qui n’envoie jamais d’e-mail.' },
    'envoi-emails': { section: 'une-lettre-qui-respecte-les-limites', texte: 'un envoi qui reprend le lendemain.' },
    'jeton-signe': { section: 'partir-en-un-clic', texte: 'un lien de désinscription signé.' },
    'validation': { section: 'un-lien-qui-reste-sur-le-site', texte: 'des adresses limitées aux pages du site.' },
    'demandes-piegees': { section: 'l-adresse-du-site-dans-les-e-mails', texte: 'des liens construits avec l’adresse de la configuration.' }
  },
  html: String.raw`
<h2>La cloche ou l’e-mail</h2>
<p>Le site prévient dans sept cas : une réponse, un commentaire sous un test, un jeu de ta liste qui vient d’être testé, un vote qui aboutit, un test accepté ou refusé, un « j’aime ».</p>
<p>Tout apparaît dans la <b>cloche</b>, en haut de la page. Un e-mail part seulement si tu l’as demandé, avec un maximum par jour. Un « j’aime » n’en envoie jamais : c’est agréable, pas urgent.</p>
<h2>Un lien qui reste sur le site</h2>
<p>Chaque notification mène quelque part. Le site n’accepte que des adresses <b>internes</b>, qui commencent par une seule barre. Voici l’idée, réécrite pour le cours :</p>
<pre>const interne = (lien) =&gt; /^\/(?!\/)/.test(lien) ? lien : "/";</pre>
<p><code>(?!\/)</code> veut dire « pas suivi d’une autre barre ». Pourquoi ? Un lien comme <code>//autre-site.example</code> ressemble à une adresse interne, mais le navigateur l’ouvre sur un autre site.</p>
<h2>Une lettre qui respecte les limites</h2>
<p>L’administrateur envoie la lettre d’un bouton. Elle réunit les tests et les articles parus depuis la précédente. Seuls les membres inscrits à la lettre la reçoivent.</p>
<p>Le service d’envoi limite le nombre de messages par jour. Le site s’arrête avant cette limite, note où il en est, et <b>reprend le lendemain</b>. Personne n’est oublié, et personne ne reçoit la lettre deux fois.</p>
<h2>Partir en un clic</h2>
<p>Le lien de désinscription contient le numéro du compte et sa signature. Il marche sans se connecter. Changer le numéro ne sert à rien : la signature ne correspondrait plus.</p>
<h2>L’adresse du site dans les e-mails</h2>
<p>Les liens envoyés par e-mail (confirmation, nouveau mot de passe, désinscription) sont construits avec l’adresse du site écrite dans sa configuration, jamais avec l’en-tête <code>Host</code> de la requête, que n’importe qui peut écrire. Voici un exemple <b>réécrit</b>, qui n’est pas le code du projet :</p><pre>const ADRESSE_DU_SITE = process.env.ADRESSE_DU_SITE ?? "https://exemple.fr";
function lienDeConfirmation(jeton) {
  return new URL("/confirmer?jeton=" + encodeURIComponent(jeton), ADRESSE_DU_SITE).toString();
}</pre><p>Avec un <code>Host</code> falsifié, un lien de réinitialisation pointerait vers le site d’un pirate, et lui donnerait le jeton.</p>`,
  ateliers: [
    { id: 'interne', type: 'javascript', titre: 'Rester sur le site', consigne: '<p>Sans motif cette fois : <code>estInterne</code> répond vrai si le lien commence par une barre, mais <b>pas</b> par deux.</p>', indice: '<code>return lien.startsWith("/") &amp;&amp; !lien.startsWith("//");</code>', depart: 'const estInterne = (lien) => true;\n\nconsole.log(estInterne("/jeu/12"));\nconsole.log(estInterne("//autre-site.example"));', solution: 'const estInterne = (lien) => lien.startsWith("/") && !lien.startsWith("//");\n\nconsole.log(estInterne("/jeu/12"));\nconsole.log(estInterne("//autre-site.example"));', attendu: { tests: [{ expression: 'estInterne("/jeu/12")', vaut: true, message: '/jeu/12 est une page du site.' }, { expression: 'estInterne("//autre-site.example")', vaut: false, message: 'Deux barres mènent vers un autre site.' }, { expression: 'estInterne("https://autre-site.example")', vaut: false, message: 'Une adresse complète peut mener ailleurs.' }] } }
  ],
  questions: [
    { id: 'aime', q: 'Un « j’aime » apparaît dans la cloche, mais n’envoie pas d’e-mail.', vf: true, explication: 'Il n’est pas assez important pour déranger.' },
    { id: 'reste', q: 'La lettre atteint la limite du jour. Que fait le site ?', choix: ['Il oublie les autres', 'Il reprend le lendemain', 'Il renvoie tout depuis le début'], bonne: 1, explication: 'Il a noté où il s’était arrêté.' },
    { id: 'signe', q: 'Pourquoi signer le lien de désinscription ?', choix: ['Pour qu’il n’agisse que sur le bon compte', 'Pour cacher le message', 'Pour le raccourcir'], bonne: 0, explication: 'Sinon, changer un numéro désinscrirait quelqu’un d’autre.' },
    { id: 'host-lien', q: 'Pourquoi ne pas utiliser <code>Host</code> pour un lien d’e-mail ?', choix: ['Celui qui envoie la requête choisit sa valeur', 'Il est trop long', 'Il change chaque jour'], bonne: 0, explication: 'Un en-tête se falsifie facilement.' },
    { id: 'host-config', q: 'Où le site prend-il son adresse ?', choix: ['Dans la requête', 'Dans sa configuration', 'Dans le cookie'], bonne: 1, explication: 'Une seule source fiable.' }
  ]
});
