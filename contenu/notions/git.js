COURS.registre.notion({
  id: 'git', titre: 'Git et les commits', synonymes: ['git', 'commit', 'dépôt'],
  theme: 'git', niveau: 'débutant', duree: '12 min', avant: ['modifier-fichiers', 'lire-commande'],
  resume: 'Tu sauras enregistrer les étapes d’un projet pour pouvoir y revenir.',
  html: String.raw`
<p>Tu as peut-être déjà vu un dossier avec <code>rapport-final</code>, <code>rapport-final-2</code> et <code>rapport-VRAIMENT-final</code>. <b>Git</b> évite cela. Ce programme garde l’historique d’un dossier, avec une explication pour chaque étape.</p>
<div class="analogie"><p>Dans un jeu, tu sauvegardes avant un passage difficile. Si tu rates, tu repars de là. Un <b>commit</b> est une sauvegarde de ton projet, avec un petit mot qui dit où tu en étais.</p></div>
<h2>En trois temps</h2>
<pre>git init                          # une seule fois : suivre ce dossier
git add recette.txt               # choisir ce qui ira dans la photo
git commit -m "Ajoute la recette" # prendre la photo</pre>
<ul><li><code>git init</code> crée un <b>dépôt</b> : le dossier est maintenant suivi ;</li><li><code>git add</code> <b>prépare</b> les fichiers. <code>git add .</code> prépare tout ;</li><li><code>git commit</code> <b>enregistre</b> ce qui est préparé, avec un message.</li></ul>
<p>Pourquoi deux étapes ? Pour choisir. Tu as peut-être modifié cinq fichiers, mais deux seulement vont ensemble.</p>
<h2>Sur ton propre ordinateur, la première fois</h2>
<p>Le simulateur te connaît déjà. Un vrai Git, lui, refuse le premier commit tant qu’il ne sait pas qui tu es. À faire une seule fois :</p>
<pre>git config --global user.name "Ton nom"
git config --global user.email "toi@exemple.fr"</pre>
<p>Ce nom et cette adresse sont écrits dans chaque commit. Si le projet devient public, tout le monde peut les lire : GitHub propose une adresse spéciale pour ne pas montrer la tienne.</p>
<p>Selon ton installation, la première branche s’appelle <code>main</code> ou <code>master</code>. Pour choisir <code>main</code>, crée le dépôt avec <code>git init -b main</code>.</p>
<h2>Où en suis-je ?</h2>
<p><code>git status</code> montre ce qui a changé et ce qui est préparé. Tape-le souvent : il ne modifie rien.</p>
<h2>Ce que Git doit ignorer</h2>
<p>Un fichier nommé <code>.gitignore</code> liste ce qui ne doit jamais être enregistré, un nom par ligne : les secrets (<code>.env</code>), les données privées, les gros dossiers recréables comme <code>node_modules/</code>.</p>`,
  ateliers: [
    { id: 'premier', type: 'terminal', systeme: 'linux', schema: true, titre: 'Ton premier commit', consigne: '<p>Tu es dans le dossier <code>carnet</code>. Commence à le suivre avec Git, puis enregistre <code>idees.txt</code> dans un commit.</p>',
      indice: 'Trois commandes : <code>git init</code>, <code>git add idees.txt</code>, puis <code>git commit -m "Premières idées"</code>.',
      fichiers: { 'carnet/idees.txt': 'Planter des tomates\n' }, depart: 'carnet', solution: ['git init', 'git status', 'git add idees.txt', 'git commit -m "Premières idées"'], attendu: [{ depot: true }, { commits: 1 }, { suivi: 'idees.txt' }], bravo: 'Cette version est enregistrée : tu pourras toujours y revenir.' },
    { id: 'ignorer', type: 'terminal', systeme: 'linux', titre: 'Garder un secret hors de Git', consigne: '<p>Le fichier <code>.env</code> contient un mot de passe. Fais-le ignorer par Git, puis enregistre <b>tout le reste</b> dans un commit.</p>',
      indice: 'D’abord <code>echo .env &gt; .gitignore</code>, ensuite seulement <code>git add .</code>, puis <code>git commit -m "Début du projet"</code>.',
      fichiers: { 'site/.env': 'MOT_DE_PASSE=exemple\n', 'site/index.html': '<h1>Bonjour</h1>\n' }, depart: 'site', git: { dossier: 'site' }, solution: ['echo .env > .gitignore', 'git add .', 'git status', 'git commit -m "Début du projet"'],
      attendu: [{ commits: 1 }, { suivi: 'index.html' }, { suivi: '.gitignore' }, { nonSuivi: '.env' }, { existe: 'site/.env' }], bravo: 'Le secret est toujours sur ta machine, mais pas dans l’historique.' }
  ],
  pieges: String.raw`<ul><li><b>Ajouter <code>.gitignore</code> trop tard.</b> Un secret déjà enregistré reste dans l’historique. Il faut le remplacer.</li>
<li><b>Des messages vides de sens.</b> « Modifs » n’aidera personne dans six mois. « Corrige le prix négatif », si.</li></ul>`,
  questions: [
    { id: 'add', q: 'À quoi sert <code>git add</code> ?', choix: ['À enregistrer définitivement', 'À choisir ce qui ira dans le prochain commit', 'À créer un fichier'], bonne: 1, explication: 'L’enregistrement vient ensuite, avec <code>git commit</code>.' },
    { id: 'status', q: '<code>git status</code> peut modifier tes fichiers.', vf: false, explication: 'Il montre seulement l’état du dossier.' },
    { id: 'message', q: 'Quel est le meilleur message de commit ?', choix: ['« Changements »', '« Corrige l’envoi du formulaire vide »', '« aaa »'], bonne: 1, explication: 'Il dit ce qui a changé, et permet de retrouver l’étape plus tard.' }
  ],
  retenir: ['Un commit est une étape enregistrée, avec un message.', '<code>add</code> prépare, <code>commit</code> enregistre.', '<code>.gitignore</code> écarte les secrets, avant le premier commit.']
});
