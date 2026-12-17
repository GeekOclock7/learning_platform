COURS.registre.chapitre({
  id: 'machine', projet: 'pokebot', titre: 'Le Raspberry Pi',
  resume: 'Tu sauras faire vivre un site sur un ordinateur grand comme une carte bancaire, et reconnaître ses limites.',
  notions: ['service', 'ssh', 'droits-linux', 'tache-de-fond'],
  exemples: {
    service: { section: 'le-fichier-du-service', texte: 'le fichier qui demande à Linux de garder PokéBot en vie.' },
    ssh: { section: 'sans-ecran-ni-clavier', texte: 'une machine pilotée seulement à distance.' },
    'droits-linux': { section: 'chacun-ses-droits', texte: 'le site tourne sans les droits d’administrateur.' },
    'tache-de-fond': { section: 'une-nuit-bien-reglee', texte: 'redémarrage, entretien puis sauvegarde, dans cet ordre.' }
  },
  html: String.raw`
<p>Pendant ses deux premiers mois en ligne, PokéBot a tourné sur un <b>Raspberry Pi 3</b>, un petit ordinateur à bas prix. Il consomme quelques watts, et peut donc rester allumé jour et nuit.</p>
<h2>Sans écran ni clavier</h2>
<p>Le Pi est posé dans un coin, branché au courant. On le pilote par SSH depuis un PC. Son système est une version de Linux sans bureau ni fenêtres, ce qui laisse plus de mémoire au site.</p>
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
<h2>Chacun ses droits</h2>
<p>Le site tourne avec un compte ordinaire, pas comme administrateur. S’il était piraté, l’attaquant n’aurait pas tout de suite la main sur la machine entière.</p>
<h2>Une nuit bien réglée</h2>
<table><tr><th>Heure</th><th>Tâche</th></tr><tr><td>4 h 30</td><td>redémarrage, pour repartir avec une mémoire propre</td></tr><tr><td>vers 4 h 50</td><td>entretien de la base</td></tr><tr><td>5 h 30</td><td>sauvegarde</td></tr></table>
<p>L’ordre compte : on sauvegarde une base qui vient d’être nettoyée, pendant que personne n’utilise le site.</p>
<h2>Les limites</h2>
<p>Le Pi a fini par se figer. Les suspects : une carte mémoire lente et une alimentation trop faible. Quand la mémoire est pleine, Linux utilise le disque à la place : c’est le <b>swap</b>. Sur une carte mémoire, c’est si lent que tout s’arrête.</p>
<p>Le projet a donc prévu de passer à un PC portable : c’est le sujet du chapitre <a href="#/projet/pokebot/migration">Changer de machine</a>.</p>`,
  ateliers: [{ id: 'pi', type: 'terminal', systeme: 'linux', titre: 'Le site ne répond plus', consigne: '<p>Connecte-toi à la machine <code>pi</code> avec l’utilisateur <code>eleve</code>. Regarde l’état du service <code>bot</code>, lis son journal, redémarre-le, puis reviens.</p>',
    indice: '<code>ssh eleve@pi</code>, <code>systemctl status bot</code>, <code>journalctl -u bot -n 10</code>, <code>sudo systemctl restart bot</code>, <code>exit</code>.',
    machine: { distantes: { pi: { fichiers: { 'bot/server.js': '// le site\n' }, machine: { services: { bot: { etat: 'failed', port: 3333, reponse: 'PokéBot', journal: ['Démarrage', 'Site ouvert sur le port 3333', 'Mémoire maximale atteinte', 'Arrêt du programme'] } } } } } },
    solution: ['ssh eleve@pi', 'systemctl status bot', 'journalctl -u bot -n 10', 'sudo systemctl restart bot', 'exit'], attendu: [{ affiche: 'Mémoire maximale atteinte' }, { sur: 'pi', service: ['bot', 'active'], message: 'Le service « bot » n’a pas encore redémarré sur la machine « pi ».' }, { hote: 'cours' }], bravo: 'Le site remarche, mais le journal t’a donné la vraie piste : la mémoire.' }],
  questions: [
    { id: 'limite', q: 'Pourquoi limiter la mémoire du service ?', choix: ['Pour que la machine entière ne se fige pas', 'Pour payer moins cher', 'Pour accélérer le Wi-Fi'], bonne: 0, explication: 'Mieux vaut un programme relancé qu’un ordinateur bloqué.' },
    { id: 'sortie', q: 'Un programme quitte avec le code 0. Que comprend le système ?', choix: ['Tout s’est bien passé', 'Il y a eu zéro visite', 'C’est une erreur grave'], bonne: 0, explication: 'Avec <code>Restart=on-failure</code>, il ne le relance donc pas.' },
    { id: 'admin', q: 'Pourquoi le site ne tourne-t-il pas en administrateur ?', choix: ['C’est plus lent', 'Pour limiter les dégâts en cas de piratage', 'Linux l’interdit'], bonne: 1, explication: 'On donne toujours le minimum de droits.' }
  ]
});
