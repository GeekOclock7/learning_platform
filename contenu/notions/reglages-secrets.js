COURS.registre.notion({
  id: 'reglages-secrets', titre: 'Réglages et secrets', synonymes: ['.env', 'variable d’environnement', 'secret'],
  theme: 'services', niveau: 'débutant', duree: '8 min', avant: ['api', 'nodejs'],
  resume: 'Tu sauras séparer les réglages du code, et garder un mot de passe hors du projet.',
  html: String.raw`
<p>Le même programme tourne sur ton ordinateur et sur un serveur. Le port ou l’emplacement des fichiers peuvent changer d’une machine à l’autre. On ne modifie pas le code pour autant : on lui donne des <b>réglages</b> de l’extérieur.</p>
<p>Ces réglages s’appellent des <b>variables d’environnement</b>. On les écrit souvent dans un fichier nommé <code>.env</code> :</p>
<pre>PORT=3000
CLE_METEO=exemple-de-cle</pre>
<p>Node.js n’ouvre pas ce fichier tout seul. On le lui indique au lancement, avec <code>node --env-file=.env serveur.js</code>, ou le programme utilise une bibliothèque comme <code>dotenv</code>. Ensuite, il lit les réglages ainsi :</p>
<pre>const port = process.env.PORT || 8080;</pre>
<p>« Le réglage PORT, ou 8080 s’il n’existe pas. »</p>
<div class="analogie"><p>Une lampe est la même partout. La hauteur et l’ampoule se règlent chez toi, sans renvoyer la lampe à l’usine.</p></div>
<h2>Les secrets</h2>
<p>Un <b>secret</b> donne un accès : mot de passe, clé d’API, jeton. Il ne s’écrit <b>jamais dans le code</b>, car le code se partage. Il va dans <code>.env</code>, et ce fichier ne quitte pas la machine.</p>
<p>On partage à la place un modèle, <code>.env.example</code>, avec les noms mais sans les valeurs.</p>
<div class="attention"><p>Si un secret est publié, même une minute, il faut le <b>remplacer</b> auprès du service concerné. Le supprimer ne suffit pas : il a pu être copié.</p></div>`,
  ateliers: [{ id: 'modele', type: 'terminal', systeme: 'linux', titre: 'Changer un réglage sans toucher au code', consigne: '<p>Dans le dossier <code>site</code>, le fichier <code>.env</code> manque. Crée-le à partir du modèle <code>.env.example</code>, puis ajoute à la fin la ligne <code>PORT=4000</code>.</p>',
    indice: 'Un fichier dont le nom commence par un point est caché : <code>ls -a</code> le montre. Copie avec <code>cp .env.example .env</code>, puis <code>echo PORT=4000 &gt;&gt; .env</code>.',
    fichiers: { 'site/serveur.js': 'const port = process.env.PORT || 8080;\n', 'site/.env.example': 'CLE_METEO=\n' }, depart: 'site', solution: ['ls -a', 'cp .env.example .env', 'echo PORT=4000 >> .env'],
    attendu: [{ contient: ['site/.env', 'CLE_METEO='] }, { contient: ['site/.env', 'PORT=4000'] }, { contient: ['site/serveur.js', '|| 8080'] }] }],
  pieges: String.raw`<ul><li><b>Oublier de redémarrer.</b> Les réglages sont lus au démarrage du programme.</li>
<li><b>Partager une capture d’écran.</b> Vérifie qu’aucun secret n’y apparaît.</li></ul>`,
  questions: [
    { id: 'ou', q: 'Où ranger la clé d’une API ?', choix: ['Dans le code, avec un commentaire', 'Dans <code>.env</code>, qui reste sur la machine', 'Dans la page HTML'], bonne: 1, explication: 'Le code se partage ; <code>.env</code> ne doit jamais l’être.' },
    { id: 'defaut', q: 'Que vaut <code>process.env.PORT || 8080</code> si aucun réglage n’existe ?', choix: ['8080', '0', 'Une erreur'], bonne: 0, explication: '<code>||</code> fournit la valeur de secours.' },
    { id: 'fuite', q: 'Une clé a été publiée puis supprimée cinq minutes après. Elle est encore sûre.', vf: false, explication: 'Des robots cherchent les clés publiées en permanence. Il faut en créer une nouvelle et désactiver l’ancienne.' }
  ],
  retenir: ['Les réglages restent hors du code.', 'Un secret ne va jamais dans le code ni dans un message.', 'Un secret publié se remplace.']
});
