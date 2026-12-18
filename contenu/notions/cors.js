COURS.registre.notion({
  id: 'cors', titre: 'CORS : qui peut appeler ton API ?', synonymes: ['cors', 'origine', 'même origine', 'cross-origin'],
  theme: 'securite', niveau: 'avancé', duree: '8 min', avant: ['http', 'demander-donnees', 'session-cookie'],
  resume: 'Tu sauras pourquoi un navigateur refuse parfois une réponse, et ce que CORS protège vraiment.',
  html: String.raw`
<p>Tu es connecté à ta banque dans un onglet. Dans un autre, une page piégée essaie de lire tes comptes avec <code>fetch</code>. Le navigateur l’en empêche : une page ne peut pas lire les réponses d’un autre site. C’est la règle de la <b>même origine</b>.</p>
<h2>L’origine</h2>
<p>L’origine, c’est le protocole, le domaine et le port :</p>
<table><tr><th>Adresse</th><th>Même origine que <code>https://exemple.fr</code> ?</th></tr><tr><td><code>https://exemple.fr/jeux</code></td><td>oui</td></tr><tr><td><code>http://exemple.fr</code></td><td>non, autre protocole</td></tr><tr><td><code>https://api.exemple.fr</code></td><td>non, autre domaine</td></tr></table>
<p>Même sur ta machine, <code>http://localhost:3000</code> et <code>http://127.0.0.1:3000</code> sont deux origines différentes : les noms ne sont pas les mêmes.</p>
<h2>Ouvrir une porte précise</h2>
<p>Parfois, on <b>veut</b> qu’un autre site lise ses réponses. Le serveur l’annonce avec un en-tête :</p>
<pre>Access-Control-Allow-Origin: https://mon-autre-site.fr</pre>
<p>C’est <b>CORS</b>. L’en-tête ne contient qu’une origine : le serveur garde la liste des origines autorisées, et renvoie celle de la demande si elle en fait partie. Jamais <code>*</code> pour des données privées.</p>
<h2>Ce que CORS ne fait pas</h2>
<p>CORS est appliqué par le <b>navigateur</b>. Un programme, ou un terminal avec curl, l’ignore et lit tout. CORS ne remplace donc jamais une vraie vérification : connexion obligatoire et droits contrôlés sur le serveur.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Mettre <code>*</code> pour faire taire l’erreur.</b> Tu ouvres ta porte à tous les sites. Donne seulement les origines utiles.</li>
<li><b>Croire que CORS protège ton API.</b> Il protège les visiteurs d’une page piégée, pas ton serveur.</li></ul>`,
  questions: [
    { id: 'origine', q: '<code>https://exemple.fr</code> et <code>https://api.exemple.fr</code> ont-ils la même origine ?', choix: ['Oui', 'Non, le domaine est différent', 'Seulement le dimanche'], bonne: 1, explication: 'Un sous-domaine est une autre origine.' },
    { id: 'qui', q: 'Qui applique CORS ?', choix: ['Le navigateur', 'Le serveur de la banque', 'Le terminal'], bonne: 0, explication: 'C’est lui qui refuse de donner la réponse à la page.' },
    { id: 'protege', q: 'CORS empêche un programme d’appeler ton API.', vf: false, explication: 'Un programme l’ignore. Seules la connexion et les droits protègent.' }
  ],
  retenir: ['Une page ne lit pas les réponses d’une autre origine.', 'CORS liste les origines autorisées à lire.', 'La vraie protection reste sur le serveur.']
});
