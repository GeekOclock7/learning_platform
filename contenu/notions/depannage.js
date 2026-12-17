COURS.registre.notion({
  id: 'depannage', titre: 'Trouver une panne', synonymes: ['débogage', 'diagnostic'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '14 min', avant: ['service', 'ssh', 'tube-redirection'],
  resume: 'Tu sauras chercher la cause d’une panne avec méthode, au lieu d’essayer au hasard.',
  html: String.raw`
<p>Devant une panne, l’envie est de tout redémarrer. Parfois cela marche, mais tu n’apprends rien et la panne revient. Voici une méthode qui sert partout.</p>
<ol><li><b>Observer.</b> Que se passe-t-il exactement ? Depuis quand ? Pour tout le monde ?</li><li><b>Demander ce qui a changé.</b> Une mise à jour, un réglage, un disque qui se remplit ?</li><li><b>Couper le problème en deux.</b> Le site répond-il depuis sa propre machine ? Si oui, la panne est sur le chemin. Si non, elle est dans la machine.</li>
<li><b>Lire le journal.</b> La première erreur est souvent la vraie ; les suivantes en sont les conséquences.</li><li><b>Changer une seule chose à la fois</b>, puis vérifier.</li><li><b>Noter</b> la cause et la solution.</li></ol>
<div class="analogie"><p>Une lampe ne s’allume pas. Tu ne changes pas toute l’installation : tu essaies l’ampoule ailleurs, puis une autre lampe sur la même prise. Chaque essai élimine une possibilité.</p></div>
<h2>Les bonnes questions, les bonnes commandes</h2>
<table><tr><th>Question</th><th>Commande</th></tr><tr><td>Le service tourne-t-il ?</td><td><code>systemctl status site</code></td></tr><tr><td>Que dit-il ?</td><td><code>journalctl -u site -n 20</code></td></tr><tr><td>Répond-il sur place ?</td><td><code>curl http://localhost:3000</code></td></tr><tr><td>Le disque est-il plein ?</td><td><code>df -h</code></td></tr></table>
<p>À toi de jouer : deux vraies pannes classiques t’attendent.</p>`,
  ateliers: [
    { id: 'disque', type: 'terminal', systeme: 'linux', titre: 'Panne n° 1 : le site ne démarre plus', consigne: '<p>Le service <code>site</code> est en panne, et le redémarrer ne suffit pas. Trouve la cause, corrige-la sans toucher au dossier <code>donnees</code>, puis remets le site en marche.</p>',
      indice: 'Le journal parle du disque. <code>df -h</code> montre son remplissage. Regarde dans <code>journaux</code> : un vieux fichier prend toute la place. Supprime-le avec <code>rm journaux/ancien.log</code>, puis <code>sudo systemctl restart site</code>.',
      fichiers: { 'donnees/clients.db': 'à garder\n', 'journaux/ancien.log': 'très vieux journal\n', 'journaux/aujourdhui.log': '08:00 Démarrage\n' },
      machine: { disque: { base: 38, fichiers: { 'journaux/ancien.log': 55, 'journaux/aujourdhui.log': 1, 'donnees/clients.db': 6 } }, services: { site: { etat: 'failed', port: 3000, reponse: 'Bienvenue', journal: ['Service démarré', 'Erreur : impossible d’écrire, plus de place sur le disque'], si: { disque: 90 }, panne: 'Erreur : impossible d’écrire, plus de place sur le disque' } } },
      solution: ['systemctl status site', 'journalctl -u site -n 5', 'df -h', 'ls -l journaux', 'rm journaux/ancien.log', 'sudo systemctl restart site', 'curl http://localhost:3000'], attendu: [{ service: ['site', 'active'] }, { existe: 'donnees/clients.db' }], bravo: 'Pour que cela ne revienne pas, un vrai système supprime les vieux journaux automatiquement.' },
    { id: 'reglage', type: 'terminal', systeme: 'linux', titre: 'Panne n° 2 : après un changement de réglage', consigne: '<p>Depuis ce matin, le site est en panne. Quelqu’un a modifié <code>reglages.txt</code>. Trouve l’erreur dans le journal, corrige le fichier, puis remets le site en marche.</p>',
      indice: 'Le journal dit quel réglage est refusé. Le fichier ne contient qu’une ligne : réécris-la avec <code>echo "langue = fr" &gt; reglages.txt</code>, puis redémarre.',
      fichiers: { 'reglages.txt': 'langue = fr-FR-x\n' }, machine: { services: { site: { etat: 'failed', port: 3000, reponse: 'Bienvenue', journal: ['Lecture de reglages.txt', 'Erreur : langue inconnue « fr-FR-x ». Valeurs acceptées : fr, en'], si: { fichier: 'reglages.txt', contient: 'langue = fr' }, panne: 'Erreur : langue inconnue. Valeurs acceptées : fr, en' } } },
      solution: ['journalctl -u site -n 5', 'cat reglages.txt', 'echo "langue = fr" > reglages.txt', 'sudo systemctl restart site', 'curl http://localhost:3000'], attendu: [{ service: ['site', 'active'] }], bravo: 'Observer, lire, corriger une seule chose, vérifier : c’est toute la méthode.' }
  ],
  pieges: String.raw`<ul><li><b>Changer trois choses d’un coup.</b> Si ça remarche, tu ne sauras pas laquelle était la bonne.</li>
<li><b>Chercher seulement ce qu’on croit.</b> Laisse le journal te contredire.</li></ul>`,
  questions: [
    { id: 'premier', q: 'Le journal montre cinq erreurs à la suite. Laquelle regarder d’abord ?', choix: ['La première', 'La plus longue', 'Aucune'], bonne: 0, explication: 'Les suivantes en sont souvent la conséquence.' },
    { id: 'deux', q: 'Le site répond sur sa machine, mais pas depuis Internet. Où est le problème ?', choix: ['Dans le programme du site', 'Sur le chemin entre les deux', 'Nulle part'], bonne: 1, explication: 'Le programme marche. Reste le réseau, le nom de domaine ou l’intermédiaire.' },
    { id: 'une', q: 'Pourquoi changer une seule chose à la fois ?', choix: ['Pour savoir ce qui a vraiment réparé', 'Pour faire durer', 'Parce que le terminal l’impose'], bonne: 0, explication: 'Sinon, tu ne connais pas la cause, et la panne peut revenir.' }
  ],
  retenir: ['Observer, couper en deux, lire le journal.', 'Une seule modification à la fois, puis vérifier.', 'La première erreur est souvent la vraie.']
});
