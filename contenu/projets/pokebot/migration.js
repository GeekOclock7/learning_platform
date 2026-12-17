COURS.registre.chapitre({
  id: 'migration', projet: 'pokebot', titre: 'Changer de machine',
  resume: 'Tu sauras préparer un déménagement de site étape par étape, avec un retour possible.',
  notions: ['deploiement', 'service', 'sauvegarde', 'installer-logiciel', 'arret-propre', 'script', 'tache-de-fond'],
  exemples: {
    deploiement: { section: 'l-ordre-des-operations', texte: 'un plan qui garde le site en ligne le plus longtemps possible.' },
    service: { section: 'windows-n-a-pas-systemd', texte: 'un petit programme qui joue le rôle de gardien sous Windows.' },
    sauvegarde: { section: 'garder-une-porte-de-sortie', texte: 'l’ancienne machine reste intacte quelques jours.' },
    'installer-logiciel': { section: 'preparer-le-pc', texte: 'trois logiciels installés par leur nom.' },
    'arret-propre': { section: 'ce-que-fait-le-superviseur', texte: 'un programme qui en relance un autre selon son code de sortie.' },
    'script': { section: 'les-gestes-du-quotidien', texte: 'un seul script pour cinq gestes courants.' },
    'tache-de-fond': { section: 'demarrer-sans-que-personne-soit-la', texte: 'une tâche planifiée qui part dès l’allumage.' }
  },
  html: String.raw`
<p>Le Raspberry Pi se figeait. Le projet a préparé le passage à un PC portable sous Windows : plus de mémoire, un vrai disque, et une batterie qui protège des petites coupures de courant.</p>
<div class="note"><p>Ce chapitre décrit le plan préparé en décembre 2026. À cette date, les scripts Windows n’avaient pas encore été essayés sur une vraie machine.</p></div>
<h2>Ce qui change, ce qui reste</h2>
<p>Le code, la base et l’adresse du site restent les mêmes. Seule la machine change. C’est le bénéfice d’avoir séparé trois choses : le <b>code</b> sur GitHub, les <b>données</b> dans un fichier, et les <b>réglages</b> dans <code>.env</code>.</p>
<h2>Préparer le PC</h2>
<pre>winget install --id OpenJS.NodeJS.LTS -e
winget install --id Git.Git -e
winget install --id Cloudflare.cloudflared -e
git clone https://github.com/… C:\pokebot</pre><p>Trois logiciels, puis le code. Il faut fermer et rouvrir PowerShell avant de continuer, pour qu’il trouve les nouveaux programmes. Le dossier ne doit pas être dans OneDrive : la synchronisation toucherait à la base pendant qu’elle est ouverte, et pourrait l’abîmer.</p><p>Les bibliothèques sont réinstallées sur place : le processeur n’est pas de la même famille.</p>
<h2>Windows n’a pas systemd</h2>
<table><tr><th>Sur le Pi</th><th>Sur le PC</th></tr><tr><td>service systemd</td><td>tâche planifiée et superviseur</td></tr><tr><td>minuterie de sauvegarde</td><td>tâche planifiée à la même heure</td></tr><tr><td>journal de systemd</td><td>fichiers de journal, un par jour</td></tr></table>
<p>Le projet contient donc un petit <b>superviseur</b>, écrit en JavaScript. Windows le démarre à l’allumage. Il lance PokéBot, note ce qu’il écrit et le relance s’il s’arrête sur une erreur.</p>
<p>Autre différence : Linux peut demander poliment à un programme de s’arrêter. Windows le coupe plus brutalement. Le superviseur envoie donc d’abord un message, et PokéBot ferme proprement sa base.</p>
<h2>Ce que fait le superviseur</h2>
<table><tr><th>Le programme s’arrête avec…</th><th>Le superviseur…</th></tr><tr><td>le code 0</td><td>le laisse arrêté : c’était voulu</td></tr><tr><td>le code 75</td><td>le relance : on a cliqué sur « Redémarrer »</td></tr><tr><td>un autre code</td><td>le relance : il est tombé</td></tr></table><p>Il écrit un journal par jour et lance le contrôle du site après chaque démarrage. Il reçoit aussi des ordres, seulement depuis la machine elle-même.</p><p>Pour l’arrêt, il envoie un message au programme, son « enfant » :</p><pre>process.on('message', m =&gt; {
  if (m === 'arret') gracefulShutdown('arrêt demandé');
});</pre>
<h2>Démarrer sans que personne soit là</h2>
<p>Une <b>tâche planifiée</b> de Windows lance le superviseur à l’allumage, même si personne n’ouvre de session. Le mot de passe du compte n’est pas enregistré. Elle fonctionne sur batterie et n’a pas de limite de durée. Une deuxième tâche fait la sauvegarde à 5 h 30.</p><p>Deux réglages sont faciles à oublier : empêcher la <b>mise en veille</b>, et ne rien faire quand on ferme l’écran. Un ordinateur endormi n’héberge rien.</p>
<h2>L’ordre des opérations</h2>
<ol><li><b>Préparer</b> le PC pendant que le Pi continue à servir le site.</li><li><b>Arrêter</b> le Pi : la coupure commence ici.</li><li><b>Copier</b> la base et les réglages.</li><li><b>Démarrer</b> sur le PC et vérifier sur place, avec <code>localhost</code>.</li><li><b>Déplacer le tunnel</b> : l’adresse publique mène maintenant au PC.</li><li><b>Vérifier</b> depuis un téléphone, hors du réseau de la maison.</li></ol>
<p>Tout ce qui peut être fait avant la coupure est fait avant. Elle dure alors une vingtaine de minutes au lieu de plusieurs heures.</p>
<h2>Ce que contient l’archive</h2>
<p>Le script d’export arrête les services du Pi et note lesquels marchaient. Puis il range dans une seule archive la base, vérifiée, les réglages et les secrets. Rien n’est effacé.</p><p>Cette archive contient des mots de passe. Elle voyage par une connexion chiffrée, avec <code>scp</code>, et on la supprime des deux côtés à la fin.</p>
<h2>Jamais les deux ensemble</h2>
<p>Si les deux machines tournent en même temps, il y a deux bots et deux bases qui se contredisent. Le script d’export arrête donc le Pi et l’empêche de redémarrer tout seul.</p>
<h2>Garder une porte de sortie</h2>
<p>Le Pi reste éteint mais <b>intact</b> pendant quelques jours. Si le PC pose problème, on peut revenir. On n’efface l’ancien que lorsque le nouveau a fait ses preuves.</p>
<h2>Si le Pi ne démarre plus</h2>
<p>Le plan de secours part de la dernière sauvegarde. On perd ce qui s’est passé depuis. Les secrets n’y sont pas : il faut les reprendre ailleurs. Un bon plan prévoit le cas où l’ancienne machine est déjà morte.</p>
<h2>Vérifier vraiment</h2>
<ol><li>Le site répond sur place.</li><li>Le script de contrôle ne signale rien.</li><li>Le site s’ouvre depuis un téléphone, hors du Wi-Fi de la maison.</li><li>Le bot répond à une commande.</li><li>Après un redémarrage complet, tout revient sans toucher au clavier.</li><li>Le lendemain, une sauvegarde a bien été faite.</li></ol>
<h2>Revenir en arrière</h2>
<p>Le chemin du retour est préparé, lui aussi : arrêter le PC, copier ses nouvelles données vers le Pi, puis réactiver les services notés au départ. L’ordre reste le même : <b>arrêter l’un avant de démarrer l’autre</b>.</p>
<h2>Les gestes du quotidien</h2>
<table><tr><th>Pour…</th><th>Commande sur le PC</th></tr><tr><td>voir l’état</td><td><code>pokebot.ps1 etat</code></td></tr><tr><td>suivre le journal</td><td><code>pokebot.ps1 journal</code></td></tr><tr><td>redémarrer</td><td><code>pokebot.ps1 redemarrer</code></td></tr><tr><td>sauvegarder tout de suite</td><td><code>pokebot.ps1 sauvegarder</code></td></tr><tr><td>mettre à jour</td><td><code>mettre-a-jour.ps1</code></td></tr></table><p>Un seul script avec quelques mots simples : pas besoin de retenir de longues commandes.</p>`,
  ateliers: [{ id: 'demenager', type: 'terminal', systeme: 'linux', titre: 'Un mini-déménagement', consigne: '<p>Le dossier <code>ancien</code> contient le projet. Prépare <code>nouveau</code> avec une copie de <code>prices.db</code> et de <code>.env</code>, <b>sans rien retirer</b> de l’ancien. Arrête d’abord le service <code>ancien</code>, et démarre le service <code>nouveau</code> à la fin.</p>',
    indice: '<code>sudo systemctl stop ancien</code>, <code>mkdir nouveau</code>, <code>cp ancien/prices.db ancien/.env nouveau</code>, puis <code>sudo systemctl start nouveau</code>.',
    fichiers: { 'ancien/prices.db': 'ventes : 1250\n', 'ancien/.env': 'PORT=3333\n' }, machine: { services: { ancien: { etat: 'active', port: 3333, reponse: 'ancien', journal: ['Service démarré'] }, nouveau: { etat: 'inactive', port: 3333, reponse: 'nouveau', journal: ['Jamais démarré'], si: { fichier: 'nouveau/.env', contient: 'PORT=3333' }, panne: 'Erreur : nouveau/.env est introuvable' } } },
    solution: ['sudo systemctl stop ancien', 'mkdir nouveau', 'cp ancien/prices.db ancien/.env nouveau', 'sudo systemctl start nouveau'], attendu: [{ contient: ['nouveau/prices.db', '1250'] }, { contient: ['nouveau/.env', 'PORT=3333'] }, { existe: 'ancien/prices.db' }, { service: ['ancien', 'inactive'] }, { service: ['nouveau', 'active'] }] }],
  questions: [
    { id: 'avant', q: 'Pourquoi préparer la nouvelle machine avant d’arrêter l’ancienne ?', choix: ['Pour raccourcir la coupure', 'Pour user les deux', 'Parce que Windows l’exige'], bonne: 0, explication: 'Le site reste en ligne pendant toute la préparation.' },
    { id: 'deux', q: 'Pourquoi ne jamais faire tourner les deux machines ensemble ?', choix: ['Cela consomme trop', 'Deux bots et deux bases différentes', 'Le nom de domaine disparaît'], bonne: 1, explication: 'Les données se sépareraient, et les alertes arriveraient en double.' },
    { id: 'garder', q: 'Quand effacer l’ancienne machine ?', choix: ['Tout de suite', 'Après quelques jours sans problème', 'Avant de commencer'], bonne: 1, explication: 'Tant qu’elle est intacte, le retour est possible.' },
    { id: 's4u', q: 'Pourquoi empêcher la mise en veille du PC ?', choix: ['Un ordinateur endormi n’héberge plus le site', 'Pour économiser du courant', 'Pour protéger l’écran'], bonne: 0, explication: 'Le site doit répondre jour et nuit.' },
    { id: 'secours', q: 'Que manque-t-il dans une sauvegarde quotidienne pour tout reconstruire ?', choix: ['La base', 'Les secrets', 'Les ventes'], bonne: 1, explication: 'Ils sont gardés à part.' },
    { id: 'retour', q: 'Dans quel ordre revenir au Pi ?', choix: ['Démarrer le Pi, puis arrêter le PC', 'Les deux en même temps', 'Arrêter le PC, puis démarrer le Pi'], bonne: 2, explication: 'Jamais deux machines en même temps.' }
  ]
});
