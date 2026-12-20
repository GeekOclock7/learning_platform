COURS.registre.notion({
  id: 'processus', titre: 'Voir et arrêter un programme qui tourne', synonymes: ['processus', 'ps', 'top', 'kill', 'PID', 'gestionnaire des tâches'],
  theme: 'terminal', niveau: 'intermédiaire', duree: '7 min', avant: ['programme', 'lire-commande', 'service'],
  resume: 'Tu sauras voir les programmes en cours sur une machine, et arrêter celui qui est bloqué.',
  html: String.raw`
<p>Un programme lancé devient un <b>processus</b> : il a sa place en mémoire et reçoit un numéro, le <b>PID</b>. Le même programme lancé deux fois donne deux processus.</p>
<h2>Voir ce qui tourne</h2>
<table><tr><th>Commande Linux</th><th>Effet</th></tr><tr><td><code>ps aux</code></td><td>la liste de tous les processus, avec leur PID</td></tr><tr><td><code>ps aux | grep node</code></td><td>seulement ceux qui contiennent « node » : le <code>|</code> passe la liste à <code>grep</code>, qui filtre</td></tr><tr><td><code>top</code></td><td>la liste en direct, triée par processeur utilisé ; <code>q</code> pour quitter</td></tr></table>
<p>Sous Windows, le <b>Gestionnaire des tâches</b> (Ctrl + Maj + Échap) montre la même chose.</p>
<h2>Arrêter un processus</h2>
<pre>kill 4127       # demande poliment au processus 4127 de s’arrêter
kill -9 4127    # le coupe net, sans lui laisser le temps de ranger</pre>
<p><code>kill</code> envoie un <b>signal</b>, un court message du système au programme. Le premier laisse le programme fermer ses fichiers proprement. <code>-9</code> le coupe sans prévenir : à garder pour un programme vraiment bloqué, car une base de données en cours d’écriture peut s’abîmer.</p>
<p>Dans le terminal, <b>Ctrl + C</b> arrête le programme lancé au premier plan.</p>
<h2>Et un service ?</h2>
<p>Un programme surveillé par systemd peut être relancé s’il s’arrête : c’est le cas si son réglage <code>Restart</code> le demande. Pour l’arrêter vraiment, on passe par <code>systemctl stop</code>, pas par <code>kill</code>.</p>`,
  ateliers: [
    { id: 'bloque', type: 'terminal', systeme: 'linux', titre: 'Un programme qui s’emballe', consigne: '<p>La machine rame : un programme prend presque tout le processeur. Trouve-le avec <code>top</code>, puis arrête-le. Le site, lui, doit continuer à tourner.</p>', indice: '<code>top</code> montre le coupable en premier, avec son PID. Essaie <code>kill</code> suivi du PID ; s’il ne répond pas, <code>kill -9</code> suivi du PID.', machine: { services: { site: { etat: 'active', port: 3000, reponse: 'Bienvenue', journal: ['Service démarré'], pid: 2000, relance: true } }, processus: [{ pid: 4127, commande: 'bash boucle.sh', cpu: 98, tenace: true }] }, solution: ['top', 'kill 4127', 'kill -9 4127'], attendu: [{ processus: ['boucle.sh', false] }, { service: ['site', 'active'] }], bravo: 'Le signal poli d’abord, le coup net ensuite : c’est le bon ordre.' }
  ],
  pieges: String.raw`<ul><li><b>Commencer par <code>kill -9</code>.</b> Essaie d’abord <code>kill</code> seul : le programme peut ranger ses affaires.</li>
<li><b>Tuer un service avec <code>kill</code>.</b> systemd peut le relancer aussitôt. Utilise <code>systemctl stop</code>.</li></ul>`,
  questions: [
    { id: 'pid', q: 'Qu’est-ce qu’un PID ?', choix: ['Un mot de passe', 'Le numéro d’un processus', 'Un dossier'], bonne: 1, explication: 'Chaque processus a le sien.' },
    { id: 'top', q: 'Quelle commande montre les processus en direct ?', choix: ['<code>top</code>', '<code>ls</code>', '<code>cd</code>'], bonne: 0, explication: 'Triée par processeur utilisé.' },
    { id: 'kill9', q: '<code>kill -9</code> laisse le programme fermer ses fichiers proprement.', vf: false, explication: 'Il le coupe net. C’est <code>kill</code> seul qui laisse le temps de ranger.' }
  ],
  retenir: ['Un programme lancé est un processus, avec un PID.', '<code>ps</code> et <code>top</code> montrent ce qui tourne.', '<code>kill</code> d’abord, <code>kill -9</code> en dernier recours.']
});
