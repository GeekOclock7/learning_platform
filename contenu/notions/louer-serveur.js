COURS.registre.notion({
  id: 'louer-serveur', titre: 'Louer et préparer un serveur', synonymes: ['vps', 'hébergement', 'serveur loué', 'fail2ban', 'ubuntu'],
  theme: 'exploitation', niveau: 'avancé', duree: '9 min', avant: ['ssh', 'service', 'pare-feu', 'droits-linux'],
  resume: 'Tu sauras ce qu’est un serveur loué et dans quel ordre le protéger.',
  html: String.raw`
<p>Un site doit répondre jour et nuit. Plutôt que de laisser un ordinateur allumé chez soi, on peut en louer un dans un <b>centre de données</b>, un bâtiment prévu pour cela.</p>
<h2>Une part de machine</h2>
<p>Un <b>VPS</b>, « serveur privé virtuel », est une part d’un gros ordinateur. Elle se comporte comme une machine entière : son propre système, ses fichiers, son adresse. Tu la pilotes par SSH.</p>
<div class="analogie"><p>Un appartement dans un immeuble : les murs sont partagés, mais tu as ta porte et tes clés. Et c’est à toi de fermer les fenêtres.</p></div>
<h2>Les premières heures</h2>
<p>Une machine visible sur Internet reçoit très vite des essais de connexion automatiques. Avant d’y mettre un site :</p>
<ol><li>installe les mises à jour, et active celles de sécurité ;</li><li>crée une <b>paire de clés</b> SSH, et copie la clé publique sur le serveur ;</li><li><b>vérifie</b> que la connexion par clé marche, dans une deuxième fenêtre ;</li><li>seulement ensuite, interdis la connexion par mot de passe ;</li><li>règle le pare-feu : autorise SSH <b>avant</b> de l’activer ;</li><li>crée un compte ordinaire pour faire tourner le site.</li></ol>
<p>L’ordre compte. Fermer l’ancienne porte avant d’avoir essayé la nouvelle te laisserait dehors.</p>
<h2>Deux aides utiles</h2>
<p><b>fail2ban</b> bloque pour un temps une adresse qui rate trop de connexions. Et systemd peut limiter un service : <code>ProtectSystem=strict</code> l’empêche d’écrire dans le système, et <code>NoNewPrivileges=true</code> de gagner des droits.</p>
<h2>Ce qui reste à ta charge</h2>
<p>L’entreprise s’occupe du matériel. Les mises à jour, les sauvegardes et la surveillance sont pour toi, sauf si le contrat dit le contraire.</p>`,
  ateliers: [
    { id: 'journal', type: 'terminal', systeme: 'linux', titre: 'Qui essaie d’entrer ?', consigne: '<p>Le fichier <code>connexions.log</code> garde les essais de connexion. Range seulement les lignes qui contiennent <b>refuse</b> dans <code>suspects.txt</code>, puis affiche ce fichier.</p>', indice: '<code>grep refuse connexions.log &gt; suspects.txt</code>, puis <code>cat suspects.txt</code>.', fichiers: { 'connexions.log': '03:12 admin refuse\n03:12 root refuse\n08:30 lea accepte\n03:13 test refuse\n' }, solution: ['cat connexions.log', 'grep refuse connexions.log > suspects.txt', 'cat suspects.txt'], attendu: [{ contient: ['suspects.txt', '03:12 admin refuse\n03:12 root refuse\n03:13 test refuse'] }, { affiche: '03:13 test refuse' }], bravo: 'Trois essais en deux minutes, au milieu de la nuit : c’est un robot. fail2ban fait ce tri tout seul.' }
  ],
  pieges: String.raw`<ul><li><b>Faire tourner le site comme administrateur.</b> Une faille du site donnerait alors toute la machine.</li>
<li><b>Croire que le fournisseur sauvegarde tout.</b> Vérifie le contrat, et garde une copie ailleurs.</li></ul>`,
  questions: [
    { id: 'vps', q: 'Qu’est-ce qu’un VPS ?', choix: ['Une part d’un gros ordinateur, louée et pilotée à distance', 'Un nom de domaine', 'Un logiciel de dessin'], bonne: 0, explication: 'Elle se comporte comme une machine entière.' },
    { id: 'ordre', q: 'Quand couper la connexion par mot de passe ?', choix: ['Tout de suite', 'Jamais', 'Après avoir essayé la connexion par clé'], bonne: 2, explication: 'Sinon, tu risques de rester dehors.' },
    { id: 'compte', q: 'Pourquoi un compte ordinaire pour le site ?', choix: ['Il est plus rapide', 'Si le site est piraté, les dégâts sont limités', 'Linux l’exige'], bonne: 1, explication: 'Il ne peut pas modifier tout le système.' }
  ],
  retenir: ['Un VPS est une machine louée, à protéger soi-même.', 'On essaie la nouvelle porte avant de fermer l’ancienne.', 'Le site tourne avec un compte aux droits limités.']
});
