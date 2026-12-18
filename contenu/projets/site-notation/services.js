COURS.registre.chapitre({
  id: 'services', projet: 'site-notation', titre: 'Les services extérieurs',
  resume: 'Tu sauras utiliser cinq services sans dépendre d’aucun.',
  notions: ['api', 'jeton-acces', 'cache', 'file-attente', 'gerer-erreurs', 'plusieurs-langues'],
  exemples: {
    'api': { section: 'cinq-services', texte: 'ce que chacun apporte au site.' },
    'jeton-acces': { section: 'le-catalogue-de-jeux', texte: 'une clé échangée contre un laissez-passer temporaire.' },
    'cache': { section: 'ne-pas-redemander', texte: 'une recherche gardée quatorze jours.' },
    'file-attente': { section: 'le-catalogue-de-jeux', texte: 'des demandes espacées pour tout le site.' },
    'gerer-erreurs': { section: 'quand-un-service-tombe', texte: 'un site qui marche même sans ses fournisseurs.' },
    'plusieurs-langues': { section: 'ecrire-un-prix', texte: 'la même somme, écrite selon les habitudes de chaque langue.' }
  },
  html: String.raw`
<h2>Cinq services</h2>
<table><tr><th>Service</th><th>Ce qu’il apporte</th></tr>
<tr><td>IGDB</td><td>les fiches de jeux : titre, image, date, genres</td></tr>
<tr><td>DeepL ou MyMemory</td><td>la traduction des textes longs</td></tr>
<tr><td>LanguageTool</td><td>la correction de l’orthographe</td></tr>
<tr><td>IsThereAnyDeal</td><td>les prix dans les boutiques</td></tr>
<tr><td>un serveur d’e-mails</td><td>les confirmations et les notifications</td></tr></table>
<h2>Le catalogue de jeux</h2>
<p>IGDB demande un identifiant et un secret, échangés contre un jeton temporaire. Le secret reste sur le serveur : dans le navigateur, n’importe qui pourrait le copier.</p>
<p>Ce service accepte quatre demandes par seconde, pour <b>tout</b> le site. Si dix visiteurs cherchent un jeu en même temps, il ne faut pas en envoyer dix. Les demandes passent donc une par une, espacées d’au moins 300 millisecondes.</p>
<h2>Ne pas redemander</h2>
<ul><li>Une recherche est gardée 14 jours, et la fiche d’un jeu 60 jours ;</li>
<li>les prix sont gardés 12 heures seulement, car ils changent plus vite ;</li>
<li>une traduction est gardée dans la base : on ne paie pas deux fois le même paragraphe.</li></ul>
<p>Un cas est plus subtil. Deux personnes cherchent le même jeu au même instant, et rien n’est encore en cache. Le site n’envoie qu’<b>une</b> demande, et partage la réponse.</p>
<p>La bonne durée dépend de la donnée. Demande-toi : qu’est-ce qui se passe si elle est dépassée ?</p>
<h2>Quand un service tombe</h2>
<table><tr><th>Sans…</th><th>Le site…</th></tr>
<tr><td>le catalogue</td><td>cherche parmi les jeux qu’il connaît déjà</td></tr>
<tr><td>DeepL</td><td>utilise un service gratuit, plus limité</td></tr>
<tr><td>les prix</td><td>montre des liens vers les boutiques</td></tr>
<tr><td>le correcteur installé sur le serveur</td><td>utilise sa version en ligne</td></tr></table>
<h2>Respecter les textes des autres</h2>
<p>Le correcteur tourne sur le serveur du site, et un texte ne lui est envoyé que si on clique sur « Vérifier ». Pour les prix, seul le titre du jeu part. Envoyer le moins possible est une bonne habitude, même avec un service de confiance.</p>
<h2>Écrire un prix</h2>
<pre>try {
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", { style: "currency", currency }).format(amount);
} catch {
  return &#96;$&#123;amount} $&#123;currency}&#96;;
}</pre><p><code>Intl.NumberFormat</code> écrit « 19,99 € » en français et « €19.99 » en anglais britannique. Si le service de prix renvoie un code de monnaie mal formé, comme « EURO » au lieu de « EUR », <code>Intl</code> lève une erreur : le <code>catch</code> affiche alors simplement le montant et le code, au lieu de casser la page.</p>`,
  ateliers: [
    { id: 'partager', type: 'javascript', titre: 'Une seule demande pour deux', consigne: '<p>Complète <code>chercher</code> : si la réponse est déjà dans <code>memoire</code>, renvoie-la. Sinon, appelle le service <b>une fois</b> et garde la réponse.</p>', indice: '<code>if (!(titre in memoire)) { memoire[titre] = service(titre); }</code> puis <code>return memoire[titre];</code>', depart: 'let appels = 0;\nconst service = (titre) => { appels++; return "Fiche de " + titre; };\nconst memoire = {};\n\nfunction chercher(titre) {\n  return service(titre);\n}\n\nchercher("Petit Phare");\nchercher("Petit Phare");\nconsole.log("Appels :", appels);', solution: 'let appels = 0;\nconst service = (titre) => { appels++; return "Fiche de " + titre; };\nconst memoire = {};\n\nfunction chercher(titre) {\n  if (!(titre in memoire)) { memoire[titre] = service(titre); }\n  return memoire[titre];\n}\n\nchercher("Petit Phare");\nchercher("Petit Phare");\nconsole.log("Appels :", appels);', attendu: { tests: [{ expression: 'appels', vaut: 1, message: 'Deux recherches identiques : un seul appel devrait partir.' }, { expression: 'chercher("Île perdue")', vaut: 'Fiche de Île perdue', message: 'Un autre jeu doit donner sa propre fiche.' }] } }
  ],
  questions: [
    { id: 'espacer', q: 'Le catalogue accepte quatre demandes par seconde. Que fait le site ?', choix: ['Il en envoie dix', 'Il les espace, pour tous les visiteurs ensemble', 'Il refuse les visiteurs'], bonne: 1, explication: 'La limite vaut pour tout le site, pas pour chaque personne.' },
    { id: 'meme', q: 'Deux personnes font la même recherche au même instant. Combien de demandes partent ?', choix: ['Une', 'Deux', 'Aucune'], bonne: 0, explication: 'La réponse est partagée.' },
    { id: 'secours', q: 'Le site continue de marcher si le service des prix est en panne.', vf: true, explication: 'Il montre à la place des liens vers les boutiques.' },
    { id: 'prix-catch', q: 'Que se passe-t-il avec un code de monnaie mal formé ?', choix: ['La page plante', 'Le montant et le code s’affichent tels quels', 'Le prix est caché'], bonne: 1, explication: 'Le <code>catch</code> rattrape l’erreur.' },
    { id: 'prix-fr', q: 'Comment s’écrit 19,99 euros en français ?', choix: ['19,99 €', '€19.99', '19.99 EUR'], bonne: 0, explication: 'Virgule, puis symbole après.' }
  ]
});
