COURS.registre.chapitre({
  id: 'migration', projet: 'pokebot', titre: 'Changer de machine',
  resume: 'Tu sauras comment le site est passé du Raspberry Pi à un Linux qui tourne dans Windows, étape par étape, avec un retour possible.',
  notions: ['virtualisation', 'deploiement', 'service', 'sauvegarde', 'installer-logiciel', 'script', 'sed', 'bac-a-sable', 'tache-de-fond'],
  exemples: {
    'virtualisation': { section: 'preparer-windows-une-fois', texte: 'Debian tourne dans Windows, et reste allumé sans que personne ne se connecte.' },
    'deploiement': { section: 'demenager-les-donnees', texte: 'un déménagement en deux scripts, sans rien effacer.' },
    'service': { section: 'le-meme-service-avec-un-complement', texte: 'la fiche du Pi, complétée sans être modifiée.' },
    'sauvegarde': { section: 'la-sauvegarde-rattrapee', texte: 'une sauvegarde faite au démarrage suivant si le PC était éteint.' },
    'installer-logiciel': { section: 'installer-dans-debian', texte: 'un script qui installe tout et se relance sans risque.' },
    'script': { section: 'installer-dans-debian', texte: 'un script qui refuse un mauvais dossier avant de commencer.' },
    'sed': { section: 'le-meme-service-avec-un-complement', texte: 'un modèle de fiche rempli avec sed.' },
    'bac-a-sable': { section: 'installer-dans-debian', texte: 'le navigateur du bot est essayé avec son bac à sable.' },
    'tache-de-fond': { section: 'les-horaires-de-la-nuit', texte: 'des tâches comptées à partir du démarrage, et non à heure fixe.' }
  },
  html: String.raw`
<p>Le Raspberry Pi se figeait. Depuis le 17 décembre 2026, PokéBot tourne sur un PC portable sous Windows : plus de mémoire, un vrai disque, et une batterie qui protège des petites coupures de courant.</p>
<p>Mais il ne tourne pas « sous Windows » directement. Il tourne dans <b>Debian</b>, un Linux, installé dans Windows grâce à <a href="#/notion/virtualisation">WSL 2</a>. Les services, les commandes et les scripts sont donc ceux du Pi.</p>
<div class="note"><p>Un premier plan remplaçait chaque outil Linux par un outil Windows : superviseur maison, tâches planifiées, scripts PowerShell. Il a été abandonné avant d’être utilisé : garder les mêmes outils qu’au Pi était plus simple et plus sûr.</p></div>
<h2>Ce qui change, ce qui reste</h2>
<p>Le code, la base et l’adresse du site restent les mêmes. C’est le bénéfice d’avoir séparé trois choses : le <b>code</b> sur GitHub, les <b>données</b> dans un fichier, et les <b>réglages</b> dans <code>.env</code>.</p>
<table><tr><th></th><th>Sur le Pi</th><th>Sur le PC</th></tr><tr><td>Système</td><td>Linux, directement</td><td>Debian dans WSL 2</td></tr><tr><td>Lancement</td><td>services systemd</td><td>les mêmes services</td></tr><tr><td>Mémoire du service</td><td>700 Mo au plus</td><td>3 Go au plus</td></tr><tr><td>Redémarrage de 4 h 30</td><td>oui</td><td>supprimé</td></tr><tr><td>Sauvegarde</td><td>clé USB</td><td>dossier côté Windows</td></tr><tr><td>Navigateur du bot</td><td>Chromium du système</td><td>Chromium de Debian</td></tr></table>
<h2>Préparer Windows, une fois</h2>
<p>Un script PowerShell, lancé une seule fois en administrateur :</p><ul><li>fixe la mémoire et les processeurs que Debian peut prendre, dans <code>.wslconfig</code> ;</li><li>empêche Windows d’éteindre Debian quand personne ne s’en sert, et active systemd ;</li><li>coupe la mise en veille, et l’effet de l’écran rabattu ;</li><li>ouvre le port du site aux seuls réseaux privés ;</li><li>crée une tâche planifiée qui allume Debian au démarrage de Windows.</li></ul>
<p>L’astuce de cette tâche tient en une ligne :</p><pre>$action = New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\wsl.exe" -Argument "-d $Distro --exec sleep infinity"</pre>
<p>Elle lance Debian et lui fait exécuter <code>sleep infinity</code>, une attente qui ne finit jamais. Tant qu’elle tourne, la machine virtuelle reste allumée, et avec elle systemd et PokéBot. Personne n’a besoin d’ouvrir une session.</p>
<h2>Installer dans Debian</h2>
<p>Dans le terminal Debian, un script bash fait le reste. On peut le relancer sans risque : il saute ce qui est déjà fait. Il active systemd si besoin, installe Chromium, Node.js et l’outil du tunnel, réinstalle les bibliothèques sur place, puis crée les services.</p><p>Il commence par refuser un mauvais emplacement :</p><pre>case "$APP_DIR" in /mnt/*) echo "❌ Le site est dans un dossier Windows ($APP_DIR) : trop lent, et la base SQLite s’y abîme."; exit 1 ;; esac</pre>
<p><code>/mnt/…</code>, c’est le disque de Windows vu depuis Linux. Le projet doit être dans les dossiers de Debian.</p>
<p>Il vérifie aussi que Chromium démarre <b>avec son bac à sable</b>. Le bot visite des pages écrites par d’autres : la protection reste en place. Un réglage de secours existe, mais il n’est posé que si l’essai échoue, avec un avertissement dans le journal.</p>
<h2>Le même service, avec un complément</h2>
<p>La fiche du service est celle du dépôt, commune au Pi et au PC. Le script la remplit avec <code>sed</code>, puis ajoute un <b>complément</b> propre au PC :</p><pre>sed -e "s#__APP_DIR__#$APP_DIR#g" -e "s#__APP_USER__#$APP_USER#g" deploy/pokebot.service | sudo tee /etc/systemd/system/pokebot.service</pre><pre># /etc/systemd/system/pokebot.service.d/pc-portable.conf
[Service]
Environment=NODE_OPTIONS=--max-old-space-size=1536
MemoryHigh=2500M
MemoryMax=3G</pre>
<p>La fiche commune garde les limites du Pi : 384 Mo pour JavaScript, 700 Mo en tout. Le complément les relève à 1,5 Go et 3 Go, sans toucher au fichier partagé. <code>MemoryHigh</code> freine le service avant d’atteindre <code>MemoryMax</code>, le plafond. La limite n’est pas supprimée : si PokéBot s’emballe, c’est lui qui est arrêté, pas le PC.</p>
<h2>La sauvegarde rattrapée</h2>
<p>La sauvegarde garde son heure, 5 h 30, grâce à un timer systemd :</p><pre>[Timer]
OnCalendar=*-*-* 05:30:00
Persistent=true</pre>
<p><code>Persistent=true</code> : si le PC était éteint à 5 h 30, la sauvegarde est faite au démarrage suivant. Sur le Pi, le timer du redémarrage avait <code>false</code> : un redémarrage manqué n’avait pas à être rattrapé.</p>
<p>Les copies vont dans un dossier côté Windows, synchronisé avec OneDrive quand il existe. La commande <code>wslpath</code> traduit le chemin Windows en chemin Linux. Un dossier sur le même disque protège d’une base abîmée, pas d’une panne du disque : la synchronisation en ligne ajoute une copie ailleurs.</p>
<h2>Déménager les données</h2>
<ol><li><b>Sur le Pi</b>, le script d’export arrête PokéBot et le tunnel, et les empêche de repartir. Il copie la base proprement, la contrôle, ajoute ce qui n’est pas sur GitHub (réglages, secrets, sessions) et range tout dans une archive sur la clé USB.</li><li><b>Dans Debian</b>, le script d’import met de côté les données déjà présentes, dans un dossier daté : rien n’est effacé. Il installe l’archive, contrôle la base, puis propose de supprimer l’archive, qui contient les secrets.</li></ol>
<p>Tout ce qui peut être préparé l’est pendant que le Pi sert encore le site. La coupure ne commence qu’avec l’export.</p>
<h2>Jamais les deux ensemble</h2>
<p>Si les deux machines tournent en même temps, il y a deux bots et deux bases qui se contredisent. C’est pourquoi l’export arrête le Pi et l’empêche de redémarrer tout seul.</p>
<h2>Si le Pi ne démarre plus</h2>
<p>Le plan de secours part de la dernière sauvegarde. La clé USB est branchée sur le PC, puis rendue visible dans Debian par un montage. On perd ce qui s’est passé depuis, et les secrets sont à reprendre à part. Un bon plan prévoit le cas où l’ancienne machine est déjà morte.</p>
<h2>Vérifier vraiment</h2>
<ol><li>Le site répond sur le PC, sur <code>localhost</code>.</li><li>Le script de contrôle ne signale rien.</li><li>Le site s’ouvre depuis un téléphone, hors du Wi-Fi de la maison.</li><li>Le bot répond à une commande.</li><li>Après un redémarrage complet de Windows, tout revient sans toucher au clavier.</li><li>Le lendemain, une sauvegarde a bien été faite.</li></ol>
<p>Le Pi reste éteint mais <b>intact</b> quelques jours. On n’efface l’ancien que lorsque le nouveau a fait ses preuves.</p>
<h2>Revenir en arrière</h2>
<p>Le retour est prêt, lui aussi. On arrête d’abord tout dans Debian :</p><pre>sudo systemctl disable --now pokebot cloudflared pokebot-sauvegarde.timer</pre><p>puis on réactive le Pi avec son script. L’ordre reste le même : <b>arrêter l’un avant de démarrer l’autre</b>.</p>
<h2>Les gestes du quotidien</h2>
<p>Ce sont les commandes du Pi, tapées dans le terminal Debian :</p><table><tr><th>Pour…</th><th>Commande</th></tr><tr><td>voir l’état</td><td><code>systemctl is-active pokebot cloudflared pokebot-sauvegarde.timer</code></td></tr><tr><td>suivre le journal</td><td><code>journalctl -u pokebot -f</code></td></tr><tr><td>redémarrer</td><td><code>sudo systemctl restart pokebot</code></td></tr><tr><td>mettre à jour</td><td><code>bash deploy/mettre-a-jour.sh</code>, depuis le dossier du projet</td></tr></table>
<p>Depuis Windows, les fichiers se voient dans l’Explorateur, sous <code>\\wsl$\Debian\</code>. Attention : <code>wsl --shutdown</code>, dans PowerShell, éteint Debian, donc PokéBot aussi. On le rallume avec la tâche planifiée.</p>
<p>Pour reconnecter eBay, <code>node login-ebay.js</code> ouvre une fenêtre Chromium : sous WSL, elle s’affiche sur le bureau de Windows.</p>
<h2>Les horaires de la nuit</h2>
<p>Le recalcul des cotes et l’entretien de la base n’ont pas d’heure dans le code. Ils sont comptés <b>à partir du démarrage</b> :</p><pre>setTimeout(recalculerToutesLesCotes, 30 * 60000);   // 30 min après le démarrage
setInterval(recalculerToutesLesCotes, 24 * 3600000); // puis toutes les 24 h
setTimeout(entretien, 20 * 60000);                  // 20 min après le démarrage
setInterval(entretien, 24 * 3600000);</pre>
<p>Sur le Pi, le redémarrage forcé de 4 h 30 les plaçait vers 4 h 50 et 5 h. Sur le PC, ce redémarrage n’existe plus : leur heure dépend du dernier démarrage, après une mise à jour par exemple. La sauvegarde de 5 h 30, elle, reste fixe : c’est un timer systemd qui la lance, pas le serveur.</p>`,
  ateliers: [{ id: 'demenager', type: 'terminal', systeme: 'linux', titre: 'Un mini-déménagement', consigne: '<p>Le dossier <code>ancien</code> contient le projet. Prépare <code>nouveau</code> avec une copie de <code>prices.db</code> et de <code>.env</code>, <b>sans rien retirer</b> de l’ancien. Arrête d’abord le service <code>ancien</code>, et démarre le service <code>nouveau</code> à la fin.</p>',
    indice: '<code>sudo systemctl stop ancien</code>, <code>mkdir nouveau</code>, <code>cp ancien/prices.db ancien/.env nouveau</code>, puis <code>sudo systemctl start nouveau</code>.',
    fichiers: { 'ancien/prices.db': 'ventes : 1250\n', 'ancien/.env': 'PORT=3333\n' }, machine: { services: { ancien: { etat: 'active', port: 3333, reponse: 'ancien', journal: ['Service démarré'] }, nouveau: { etat: 'inactive', port: 3333, reponse: 'nouveau', journal: ['Jamais démarré'], si: { fichier: 'nouveau/.env', contient: 'PORT=3333' }, panne: 'Erreur : nouveau/.env est introuvable' } } },
    solution: ['sudo systemctl stop ancien', 'mkdir nouveau', 'cp ancien/prices.db ancien/.env nouveau', 'sudo systemctl start nouveau'], attendu: [{ contient: ['nouveau/prices.db', '1250'] }, { contient: ['nouveau/.env', 'PORT=3333'] }, { existe: 'ancien/prices.db' }, { service: ['ancien', 'inactive'] }, { service: ['nouveau', 'active'] }] }],
  questions: [
    { id: 'avant', q: 'Pourquoi préparer la nouvelle machine avant d’arrêter l’ancienne ?', choix: ['Pour raccourcir la coupure', 'Pour user les deux', 'Parce que Windows l’exige'], bonne: 0, explication: 'Le site reste en ligne pendant toute la préparation.' },
    { id: 'deux', q: 'Pourquoi ne jamais faire tourner les deux machines ensemble ?', choix: ['Cela consomme trop', 'Deux bots et deux bases différentes', 'Le nom de domaine disparaît'], bonne: 1, explication: 'Les données se sépareraient, et les alertes arriveraient en double.' },
    { id: 'garder', q: 'Quand effacer l’ancienne machine ?', choix: ['Tout de suite', 'Après quelques jours sans problème', 'Avant de commencer'], bonne: 1, explication: 'Tant qu’elle est intacte, le retour est possible.' },
    { id: 'allume', q: 'Qu’est-ce qui garde Debian allumé sans que personne ne se connecte ?', choix: ['Une tâche planifiée qui lance une attente sans fin', 'L’écran allumé', 'Le bot Discord'], bonne: 0, explication: 'Tant que <code>sleep infinity</code> tourne, la machine virtuelle reste allumée.' },
    { id: 'complement', q: 'Pourquoi relever la mémoire dans un complément plutôt que dans la fiche du service ?', choix: ['La fiche du dépôt reste commune au Pi et au PC', 'C’est plus rapide', 'systemd interdit de modifier une fiche'], bonne: 0, explication: 'Le complément ne vaut que pour cette machine.' },
    { id: 'horaire', q: 'Sur le PC, quand tourne l’entretien de la base ?', choix: ['Toujours à 4 h 50', 'Vingt minutes après le dernier démarrage, puis toutes les 24 h', 'Jamais'], bonne: 1, explication: 'Sans redémarrage de 4 h 30, l’heure varie.' },
    { id: 'retour', q: 'Dans quel ordre revenir au Pi ?', choix: ['Démarrer le Pi, puis arrêter le PC', 'Les deux en même temps', 'Arrêter le PC, puis démarrer le Pi'], bonne: 2, explication: 'Jamais deux machines en même temps.' }
  ]
});
