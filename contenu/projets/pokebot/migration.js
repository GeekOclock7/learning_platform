COURS.registre.chapitre({
  id: 'migration', projet: 'pokebot', titre: 'Changer de machine',
  resume: 'Tu sauras préparer un déménagement de site étape par étape, avec un retour possible.',
  notions: ['deploiement', 'service', 'sauvegarde'],
  exemples: {
    deploiement: { section: 'l-ordre-des-operations', texte: 'un plan qui garde le site en ligne le plus longtemps possible.' },
    service: { section: 'windows-n-a-pas-systemd', texte: 'un petit programme qui joue le rôle de gardien sous Windows.' },
    sauvegarde: { section: 'garder-une-porte-de-sortie', texte: 'l’ancienne machine reste intacte quelques jours.' }
  },
  html: String.raw`
<p>Le Raspberry Pi se figeait. Le projet a préparé le passage à un PC portable sous Windows : plus de mémoire, un vrai disque, et une batterie qui protège des petites coupures de courant.</p>
<div class="note"><p>Ce chapitre décrit le plan préparé en décembre 2026. À cette date, les scripts Windows n’avaient pas encore été essayés sur une vraie machine.</p></div>
<h2>Ce qui change, ce qui reste</h2>
<p>Le code, la base et l’adresse du site restent les mêmes. Seule la machine change. C’est le bénéfice d’avoir séparé trois choses : le <b>code</b> sur GitHub, les <b>données</b> dans un fichier, et les <b>réglages</b> dans <code>.env</code>.</p>
<h2>Windows n’a pas systemd</h2>
<table><tr><th>Sur le Pi</th><th>Sur le PC</th></tr><tr><td>service systemd</td><td>tâche planifiée et superviseur</td></tr><tr><td>minuterie de sauvegarde</td><td>tâche planifiée à la même heure</td></tr><tr><td>journal de systemd</td><td>fichiers de journal, un par jour</td></tr></table>
<p>Le projet contient donc un petit <b>superviseur</b>, écrit en JavaScript. Windows le démarre à l’allumage. Il lance PokéBot, note ce qu’il écrit et le relance s’il s’arrête sur une erreur.</p>
<p>Autre différence : Linux peut demander poliment à un programme de s’arrêter. Windows le coupe plus brutalement. Le superviseur envoie donc d’abord un message, et PokéBot ferme proprement sa base.</p>
<h2>L’ordre des opérations</h2>
<ol><li><b>Préparer</b> le PC pendant que le Pi continue à servir le site.</li><li><b>Arrêter</b> le Pi : la coupure commence ici.</li><li><b>Copier</b> la base et les réglages.</li><li><b>Démarrer</b> sur le PC et vérifier sur place, avec <code>localhost</code>.</li><li><b>Déplacer le tunnel</b> : l’adresse publique mène maintenant au PC.</li><li><b>Vérifier</b> depuis un téléphone, hors du réseau de la maison.</li></ol>
<p>Tout ce qui peut être fait avant la coupure est fait avant. Elle dure alors une vingtaine de minutes au lieu de plusieurs heures.</p>
<h2>Jamais les deux ensemble</h2>
<p>Si les deux machines tournent en même temps, il y a deux bots et deux bases qui se contredisent. Le script d’export arrête donc le Pi et l’empêche de redémarrer tout seul.</p>
<h2>Garder une porte de sortie</h2>
<p>Le Pi reste éteint mais <b>intact</b> pendant quelques jours. Si le PC pose problème, on peut revenir. On n’efface l’ancien que lorsque le nouveau a fait ses preuves.</p>`,
  ateliers: [{ id: 'demenager', type: 'terminal', systeme: 'linux', titre: 'Un mini-déménagement', consigne: '<p>Le dossier <code>ancien</code> contient le projet. Prépare <code>nouveau</code> avec une copie de <code>prices.db</code> et de <code>.env</code>, <b>sans rien retirer</b> de l’ancien. Arrête d’abord le service <code>ancien</code>, et démarre le service <code>nouveau</code> à la fin.</p>',
    indice: '<code>sudo systemctl stop ancien</code>, <code>mkdir nouveau</code>, <code>cp ancien/prices.db ancien/.env nouveau</code>, puis <code>sudo systemctl start nouveau</code>.',
    fichiers: { 'ancien/prices.db': 'ventes : 1250\n', 'ancien/.env': 'PORT=3333\n' }, machine: { services: { ancien: { etat: 'active', port: 3333, reponse: 'ancien', journal: ['Service démarré'] }, nouveau: { etat: 'inactive', port: 3333, reponse: 'nouveau', journal: ['Jamais démarré'], si: { fichier: 'nouveau/.env', contient: 'PORT=3333' }, panne: 'Erreur : nouveau/.env est introuvable' } } },
    solution: ['sudo systemctl stop ancien', 'mkdir nouveau', 'cp ancien/prices.db ancien/.env nouveau', 'sudo systemctl start nouveau'], attendu: [{ contient: ['nouveau/prices.db', '1250'] }, { contient: ['nouveau/.env', 'PORT=3333'] }, { existe: 'ancien/prices.db' }, { service: ['ancien', 'inactive'] }, { service: ['nouveau', 'active'] }] }],
  questions: [
    { id: 'avant', q: 'Pourquoi préparer la nouvelle machine avant d’arrêter l’ancienne ?', choix: ['Pour raccourcir la coupure', 'Pour user les deux', 'Parce que Windows l’exige'], bonne: 0, explication: 'Le site reste en ligne pendant toute la préparation.' },
    { id: 'deux', q: 'Pourquoi ne jamais faire tourner les deux machines ensemble ?', choix: ['Cela consomme trop', 'Deux bots et deux bases différentes', 'Le nom de domaine disparaît'], bonne: 1, explication: 'Les données se sépareraient, et les alertes arriveraient en double.' },
    { id: 'garder', q: 'Quand effacer l’ancienne machine ?', choix: ['Tout de suite', 'Après quelques jours sans problème', 'Avant de commencer'], bonne: 1, explication: 'Tant qu’elle est intacte, le retour est possible.' }
  ]
});
