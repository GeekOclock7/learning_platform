COURS.registre.notion({
  id: 'scraping', titre: 'Lire une page web avec un programme', synonymes: ['scraping', 'robots.txt', 'puppeteer', 'chromium', 'json-ld'],
  theme: 'services', niveau: 'intermédiaire', duree: '9 min', avant: ['page-html', 'expression-reguliere', 'api'],
  resume: 'Tu sauras comment un programme extrait une information d’une page, et dans quelles limites.',
  html: String.raw`
<p>Une API donne des données propres. Mais tous les sites n’en ont pas. Un programme peut alors demander la page, comme un navigateur, et chercher l’information dans son HTML. C’est le <b>scraping</b>.</p>
<h2>Trois façons, de la plus simple à la plus lourde</h2>
<table><tr><th>Méthode</th><th>Quand l’utiliser</th></tr><tr><td>Télécharger le HTML et y chercher un motif</td><td>l’information est déjà dans la page reçue</td></tr><tr><td>Lire un bloc de données caché</td><td>beaucoup de sites ajoutent une fiche JSON (<b>JSON-LD</b>) destinée aux moteurs de recherche</td></tr><tr><td>Piloter un vrai navigateur</td><td>la page se construit avec JavaScript ; c’est lent et gourmand en mémoire</td></tr></table>
<p>Pour la troisième, <b>Puppeteer</b> est une bibliothèque qui pilote <b>Chromium</b>, la base libre de Chrome. La fenêtre n’est même pas affichée.</p>
<h2>Trouver un bon repère</h2>
<p>Choisis un repère stable, comme un identifiant. « Le troisième paragraphe » changera au premier ajout.</p>
<h2>Respecter le site</h2>
<ul><li>Cherche d’abord une <b>API officielle</b> ;</li><li>lis les <b>conditions d’utilisation</b> : beaucoup de sites limitent ou interdisent cette pratique ;</li><li>regarde <code>/robots.txt</code>, où le site dit aux robots ce qu’ils peuvent visiter ;</li><li>envoie <b>peu de demandes</b>, espacées ;</li><li>ne contourne <b>jamais</b> une protection, et ne collecte pas de données personnelles.</li></ul>
<div class="analogie"><p>Lire les affiches d’une vitrine, c’est normal. Passer la nuit à photographier chaque étagère, ou forcer la porte, non.</p></div>`,
  ateliers: [
    { id: 'titres', type: 'javascript', titre: 'Extraire les titres', consigne: '<p>Voici le HTML d’une page. Complète <code>trouverTitres</code> pour obtenir la liste des textes placés entre <code>&lt;h2&gt;</code> et <code>&lt;/h2&gt;</code>.</p>', indice: 'Le motif est <code>/&lt;h2&gt;(.*?)&lt;\\/h2&gt;/g</code>. La partie entre parenthèses se trouve dans <code>m[1]</code>.', depart: 'const page = "<h2>Lampe</h2><p>30 euros</p><h2>Chaise</h2><p>45 euros</p>";\n\nfunction trouverTitres(html) {\n  return [...html.matchAll(/motif/g)].map(m => m[1]);\n}\n\nconsole.log(trouverTitres(page));', solution: 'const page = "<h2>Lampe</h2><p>30 euros</p><h2>Chaise</h2><p>45 euros</p>";\n\nfunction trouverTitres(html) {\n  return [...html.matchAll(/<h2>(.*?)<\\/h2>/g)].map(m => m[1]);\n}\n\nconsole.log(trouverTitres(page));', attendu: { tests: [{ expression: 'trouverTitres(page).join()', vaut: 'Lampe,Chaise', message: 'On devrait trouver Lampe et Chaise.' }, { expression: 'trouverTitres("<p>rien</p>").length', vaut: 0, message: 'Sans titre, la liste doit être vide.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Ne surveiller que les erreurs.</b> Si le site change, ton programme reçoit bien une page, mais n’y trouve plus rien. Surveille les « zéro résultat ».</li>
<li><b>Tout télécharger pour une ligne.</b> On peut recevoir une page par morceaux, et couper dès qu’on a trouvé.</li></ul>`,
  questions: [
    { id: 'api', q: 'Tu veux les données d’un site. Que chercher en premier ?', choix: ['Une API officielle', 'Un moyen de contourner sa protection', 'Son mot de passe'], bonne: 0, explication: 'Elle est prévue pour les programmes, et bien plus stable.' },
    { id: 'silence', q: 'Le programme ne signale aucune erreur, mais trouve « 0 résultat » depuis hier. Cause probable ?', choix: ['Tout va bien', 'La page a changé de forme', 'Le disque est plein'], bonne: 1, explication: 'C’est la panne typique de cette méthode.' },
    { id: 'robots', q: 'À quoi sert <code>robots.txt</code> ?', choix: ['À bloquer les virus', 'À accélérer le site', 'À dire aux robots ce qu’ils peuvent visiter'], bonne: 2, explication: 'C’est une consigne, que les robots sérieux respectent.' }
  ],
  retenir: ['Le scraping extrait une information du HTML d’une page.', 'Une API officielle est toujours préférable.', 'Conditions du site, rythme lent, aucun contournement.']
});
