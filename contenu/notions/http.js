COURS.registre.notion({
  id: 'http', titre: 'HTTP et HTTPS', synonymes: ['http', 'https', 'requête', 'code de statut'],
  theme: 'web', niveau: 'débutant', duree: '10 min', avant: ['client-serveur', 'port'],
  resume: 'Tu sauras ce que se disent un navigateur et un serveur, et ce que veut dire une erreur 404 ou 500.',
  html: String.raw`
<p>Pour se comprendre, le client et le serveur suivent les mêmes règles. Un ensemble de règles de ce genre s’appelle un <b>protocole</b>. Celui du web s’appelle <b>HTTP</b>.</p>
<div class="analogie"><p>Pour commander une pizza par téléphone, tu dis ce que tu veux, puis à quelle adresse, et on te répond « d’accord » ou « il n’y en a plus ». Tout le monde suit à peu près le même ordre, donc tout le monde se comprend.</p></div>
<h2>La demande</h2>
<pre>GET /recettes/tarte</pre>
<p>Elle commence par une <b>méthode</b>, c’est-à-dire l’action voulue, puis l’emplacement de ce qu’on demande.</p>
<table><tr><th>Méthode</th><th>Action</th></tr><tr><td><code>GET</code></td><td>obtenir quelque chose, sans rien modifier</td></tr>
<tr><td><code>POST</code></td><td>envoyer des informations, par exemple un formulaire</td></tr><tr><td><code>PUT</code></td><td>remplacer ou mettre à jour</td></tr><tr><td><code>DELETE</code></td><td>supprimer</td></tr></table>
<h2>La réponse</h2>
<p>Le serveur renvoie un <b>code de statut</b>, un nombre qui résume ce qui s’est passé, et souvent un contenu. <b>Le premier chiffre suffit pour comprendre</b> :</p>
<table><tr><th>Code</th><th>Sens</th><th>Exemples</th></tr>
<tr><td>2…</td><td>tout va bien</td><td><code>200</code> : voici la page</td></tr>
<tr><td>3…</td><td>va voir ailleurs, ou utilise ta copie</td><td><code>301</code> : la page a déménagé</td></tr>
<tr><td>4…</td><td>la demande pose problème</td><td><code>403</code> : interdit ; <code>404</code> : introuvable</td></tr>
<tr><td>5…</td><td>le serveur a un problème</td><td><code>500</code> : erreur dans le programme</td></tr></table>
<h2>Le S de HTTPS</h2>
<p>Avec HTTP seul, les messages passent en clair : une personne placée sur le trajet pourrait les lire. <b>HTTPS</b> les <b>chiffre</b>, c’est-à-dire les rend illisibles pour tous, sauf pour toi et le serveur. C’est comme passer d’une carte postale à une enveloppe fermée.</p>
<h2>D’autres codes utiles</h2>
<ul><li><code>302</code> ou <code>307</code> : la page est ailleurs <b>pour l’instant</b> ; <code>301</code> ou <code>308</code>, pour toujours ;</li><li><code>401</code> : « je ne sais pas qui tu es » ; <code>403</code> : « je sais, mais tu n’as pas le droit » ;</li><li><code>429</code> : trop de demandes en peu de temps ;</li><li><code>503</code> : le service est arrêté ou débordé pour le moment.</li></ul>`,
  ateliers: [{
    id: 'journal', type: 'terminal', systeme: 'linux', titre: 'Trouver la page cassée',
    consigne: '<p>Des visiteurs voient une erreur du serveur. Dans <code>visites.txt</code>, affiche seulement les lignes avec le code <code>500</code>.</p>',
    indice: 'Cherche le nombre dans le fichier : <code>grep 500 visites.txt</code>.',
    fichiers: { 'visites.txt': 'GET /accueil 200\nGET /photos 200\nPOST /contact 500\nGET /vieille-page 404\nPOST /contact 500\n' },
    solution: ['grep 500 visites.txt'], attendu: [{ affiche: 'POST /contact 500\nPOST /contact 500' }], bravo: 'Le problème vient du formulaire de contact, côté serveur.'
  }],
  pieges: String.raw`<ul><li><b>Le cadenas ne veut pas dire « site honnête ».</b> Il indique que la conversation est chiffrée. Une arnaque peut aussi utiliser HTTPS.</li>
<li><b>404 ne veut pas dire que le site est en panne.</b> Le serveur a bien répondu : c’est cette page-là qui n’existe pas.</li></ul>`,
  questions: [
    { id: 'code404', q: 'Que veut dire <code>404</code> ?', choix: ['Le serveur est éteint', 'Ce que tu demandes est introuvable', 'Tu n’es pas connecté à Internet'], bonne: 1, explication: 'Le serveur a répondu, mais il ne trouve rien à cette adresse. S’il était éteint, aucun code n’arriverait.' },
    { id: 'code500', q: 'Un code qui commence par 5 indique un problème…', choix: ['dans ta demande', 'dans ton navigateur', 'du côté du serveur'], bonne: 2, explication: '4… : la demande pose problème. 5… : le serveur n’a pas réussi à faire son travail.' },
    { id: 'get', q: 'Quelle méthode sert à lire une page ?', choix: ['<code>GET</code>', '<code>DELETE</code>', '<code>POST</code>'], bonne: 0, explication: '<i>Get</i> veut dire « obtenir ». Cette méthode ne doit rien modifier.' },
    { id: 'cadenas', q: 'Un site en HTTPS est forcément digne de confiance.', vf: false, explication: 'HTTPS protège le trajet des messages. Il ne dit rien de l’honnêteté du site.' }
  ],
  retenir: ['HTTP est l’ensemble de règles qu’utilisent le navigateur et le serveur.', '2 : tout va bien ; 4 : problème dans la demande ; 5 : problème du serveur.', 'HTTPS empêche les autres de lire la conversation.']
});
