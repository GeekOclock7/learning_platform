COURS.registre.chapitre({
  id: 'machine', projet: 'pokebot', titre: 'Le Raspberry Pi',
  resume: 'Tu sauras faire vivre un site sur un ordinateur grand comme une carte bancaire, et reconnaître ses limites.',
  notions: ['service', 'ssh', 'droits-linux', 'tache-de-fond', 'materiel', 'installer-logiciel', 'memoire-pleine', 'surveillance'],
  exemples: {
    service: { section: 'le-fichier-du-service', texte: 'le fichier qui demande à Linux de garder PokéBot en vie.' },
    ssh: { section: 'sans-ecran-ni-clavier', texte: 'une machine pilotée seulement à distance.' },
    'droits-linux': { section: 'chacun-ses-droits', texte: 'le site tourne sans les droits d’administrateur.' },
    'tache-de-fond': { section: 'une-nuit-bien-reglee', texte: 'redémarrage, entretien puis sauvegarde, dans cet ordre.' },
    'materiel': { section: 'ses-pieces', texte: 'ce que 1 Go de mémoire et une carte lente obligent à faire.' },
    'installer-logiciel': { section: 'installer-ce-qu-il-faut', texte: 'les premières lignes du script d’installation.' },
    'memoire-pleine': { section: 'les-limites', texte: 'une machine figée parce qu’elle déborde sur son disque.' },
    'surveillance': { section: 'trois-filets-de-securite', texte: 'une puce qui redémarre la machine si elle ne répond plus.' }
  },
  html: String.raw`
<p>Pendant ses deux premiers mois en ligne, PokéBot a tourné sur un <b>Raspberry Pi 3</b>, un petit ordinateur à bas prix. Il consomme quelques watts, et peut donc rester allumé jour et nuit.</p>
<h2>Ses pièces</h2>
<table><tr><th>Pièce</th><th>Sur le Pi</th><th>Conséquence</th></tr><tr><td>Mémoire</td><td>1 Go</td><td>tout doit être étalé ; deux onglets de navigateur au plus</td></tr><tr><td>Processeur</td><td>4 cœurs ARM, assez lents</td><td>une analyse prend plus de temps que sur un PC</td></tr><tr><td>Disque</td><td>une carte mémoire de 8 Go</td><td>lente, presque pleine, fragile si le courant saute</td></tr><tr><td>Clé USB</td><td>4 Go</td><td>les sauvegardes, puis la base elle-même</td></tr><tr><td>Alimentation</td><td>5 volts</td><td>trop faible, elle provoque des arrêts</td></tr></table>
<h2>Sans écran ni clavier</h2>
<p>Le Pi est posé dans un coin, branché au courant. On le pilote par SSH depuis un PC. Son système est une version de Linux sans bureau ni fenêtres, ce qui laisse plus de mémoire au site.</p>
<h2>Installer ce qu’il faut</h2>
<pre>sudo apt-get update
sudo apt-get install -y chromium build-essential python3 curl</pre><p>Le script d’installation commence ainsi. <code>-y</code> répond « oui » à toutes les questions. <code>build-essential</code> contient les outils qui fabriquent les bibliothèques compilées, pour ce processeur. Node.js et <code>cloudflared</code> sont installés ensuite.</p>
<h2>Les dossiers importants</h2>
<table><tr><th>Dossier</th><th>Contenu</th></tr><tr><td><code>~</code></td><td>le dossier personnel, avec le code du site</td></tr><tr><td><code>/etc/systemd/system/</code></td><td>la description des services</td></tr><tr><td><code>/mnt/</code></td><td>les disques ajoutés, comme la clé USB</td></tr><tr><td><code>/var/log/</code></td><td>les journaux</td></tr><tr><td><code>/tmp</code></td><td>les fichiers temporaires, effacés au redémarrage</td></tr></table>
<h2>Le fichier du service</h2>
<p>Pour que PokéBot démarre seul et soit relancé après une panne, un petit fichier le décrit à Linux. En voici l’essentiel :</p>
<pre>[Unit]
After=network-online.target

[Service]
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=5
MemoryMax=700M

[Install]
WantedBy=multi-user.target</pre>
<ul><li><code>After</code> : attendre que le réseau soit prêt ;</li><li><code>ExecStart</code> : la commande à lancer ;</li><li><code>Restart=on-failure</code> : relancer si le programme s’arrête sur une erreur, après 5 secondes ;</li><li><code>MemoryMax</code> : au-delà de 700 Mo, c’est PokéBot qui est arrêté, pas toute la machine ;</li><li><code>WantedBy</code> : le moment de l’allumage où le démarrer. Cette ligne agit une fois le service activé avec <code>systemctl enable</code>.</li></ul>
<p>Un programme qui s’arrête renvoie un nombre, le <b>code de sortie</b>. Zéro veut dire « tout va bien ». Le bouton « Redémarrer » du site utilise cette règle : il quitte exprès avec un autre nombre, 75, et Linux le relance.</p>
<h2>Piloter le service</h2>
<table><tr><th>Commande</th><th>Effet</th></tr><tr><td><code>systemctl status pokebot</code></td><td>son état et ses dernières lignes</td></tr><tr><td><code>sudo systemctl restart pokebot</code></td><td>le redémarrer</td></tr><tr><td><code>sudo systemctl enable pokebot</code></td><td>le lancer à chaque allumage</td></tr><tr><td><code>sudo systemctl daemon-reload</code></td><td>relire sa description après l’avoir modifiée</td></tr><tr><td><code>journalctl -u pokebot -f</code></td><td>suivre son journal en direct</td></tr><tr><td><code>journalctl -b -1 -n 30</code></td><td>lire la fin du démarrage <b>précédent</b></td></tr></table><p>La dernière commande est précieuse après un arrêt brutal. Au départ, le système gardait son journal en mémoire seulement : il disparaissait avec la panne. Il est maintenant écrit sur le disque.</p>
<h2>Chacun ses droits</h2>
<p>Le site tourne avec un compte ordinaire, pas comme administrateur. S’il était piraté, l’attaquant n’aurait pas tout de suite la main sur la machine entière.</p>
<h2>Une nuit bien réglée</h2>
<table><tr><th>Heure</th><th>Tâche</th></tr><tr><td>4 h 30</td><td>redémarrage, pour repartir avec une mémoire propre</td></tr><tr><td>vers 4 h 50</td><td>entretien de la base</td></tr><tr><td>5 h 30</td><td>sauvegarde</td></tr></table>
<p>L’ordre compte : on sauvegarde une base qui vient d’être nettoyée, pendant que personne n’utilise le site. Sur le PC, le redémarrage de 4 h 30 n’existe plus.</p>
<h2>Une tâche à heure fixe</h2>
<p>Sous Linux, un <b>timer</b> lance un service à une heure donnée :</p><pre>[Timer]
OnCalendar=*-*-* 04:30:00
Persistent=false</pre><p>Les étoiles veulent dire « n’importe quelle année, n’importe quel mois, n’importe quel jour ». <code>Persistent=false</code> : si la machine était éteinte à cette heure, elle ne rattrape pas le rendez-vous.</p>
<h2>Les limites</h2>
<p>Le Pi a fini par se figer. Les suspects : une carte mémoire lente et une alimentation trop faible. Quand la mémoire est pleine, Linux utilise le disque à la place : c’est le <b>swap</b>. Sur une carte mémoire, c’est si lent que tout s’arrête.</p>
<p>Le site est donc passé à un PC portable le 17 décembre 2026 : c’est le sujet du chapitre <a href="#/projet/pokebot/migration">Changer de machine</a>.</p>
<h2>Trois filets de sécurité</h2>
<ol><li>Un journal gardé après un redémarrage.</li><li>Un plafond de mémoire pour le service.</li><li>Un <b>chien de garde matériel</b> : une puce attend un signe de vie toutes les 15 secondes. Sans réponse, elle redémarre la machine.</li></ol><p>Le troisième n’a pas toujours suffi. Un jour, il a fallu débrancher le Pi à la main. Une protection se vérifie en vrai, pas seulement dans ses réglages.</p>
<h2>Le courant, coupable discret</h2>
<p>Quand la tension baisse, le Pi ralentit et peut abîmer un fichier en cours d’écriture. Une commande le dit :</p><pre>vcgencmd get_throttled     # throttled=0x0 : aucun souci</pre><p>Un jour, le noyau a noté plus de mille baisses de tension. Une autre fois, des bibliothèques abîmées empêchaient le site de démarrer : il a fallu les réinstaller. Avant d’accuser le programme, vérifie le câble et l’alimentation.</p>`,
  ateliers: [{ id: 'pi', type: 'terminal', systeme: 'linux', titre: 'Le site ne répond plus', consigne: '<p>Connecte-toi à la machine <code>pi</code> avec l’utilisateur <code>eleve</code>. Regarde l’état du service <code>bot</code>, lis son journal, redémarre-le, puis reviens.</p>',
    indice: '<code>ssh eleve@pi</code>, <code>systemctl status bot</code>, <code>journalctl -u bot -n 10</code>, <code>sudo systemctl restart bot</code>, <code>exit</code>.',
    machine: { distantes: { pi: { fichiers: { 'bot/server.js': '// le site\n' }, machine: { services: { bot: { etat: 'failed', port: 3333, reponse: 'PokéBot', journal: ['Démarrage', 'Site ouvert sur le port 3333', 'Mémoire maximale atteinte', 'Arrêt du programme'] } } } } } },
    solution: ['ssh eleve@pi', 'systemctl status bot', 'journalctl -u bot -n 10', 'sudo systemctl restart bot', 'exit'], attendu: [{ affiche: 'Mémoire maximale atteinte' }, { sur: 'pi', service: ['bot', 'active'], message: 'Le service « bot » n’a pas encore redémarré sur la machine « pi ».' }, { hote: 'cours' }], bravo: 'Le site remarche, mais le journal t’a donné la vraie piste : la mémoire.' }],
  questions: [
    { id: 'limite', q: 'Pourquoi limiter la mémoire du service ?', choix: ['Pour que la machine entière ne se fige pas', 'Pour payer moins cher', 'Pour accélérer le Wi-Fi'], bonne: 0, explication: 'Mieux vaut un programme relancé qu’un ordinateur bloqué.' },
    { id: 'sortie', q: 'Un programme quitte avec le code 0. Que comprend le système ?', choix: ['Tout s’est bien passé', 'Il y a eu zéro visite', 'C’est une erreur grave'], bonne: 0, explication: 'Avec <code>Restart=on-failure</code>, il ne le relance donc pas.' },
    { id: 'admin', q: 'Pourquoi le site ne tourne-t-il pas en administrateur ?', choix: ['C’est plus lent', 'Pour limiter les dégâts en cas de piratage', 'Linux l’interdit'], bonne: 1, explication: 'On donne toujours le minimum de droits.' },
    { id: 'journal', q: 'Pourquoi garder le journal sur le disque ?', choix: ['Pour gagner de la mémoire', 'Pour le partager', 'Pour lire ce qui s’est passé avant un arrêt brutal'], bonne: 2, explication: 'En mémoire, il disparaît avec la panne.' },
    { id: 'commande', q: 'Après avoir modifié la description d’un service, que faire d’abord ?', choix: ['<code>systemctl daemon-reload</code>', '<code>rm</code>', 'Réinstaller Linux'], bonne: 0, explication: 'systemd relit alors les fichiers.' }
  ]
});
