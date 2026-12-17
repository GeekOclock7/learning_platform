COURS.registre.notion({
  id: 'service', titre: 'Les services', synonymes: ['systemd', 'systemctl', 'journalctl'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '10 min', avant: ['programme', 'lire-commande'],
  resume: 'Tu sauras faire tourner un programme en permanence, et lire ce qu’il raconte.',
  html: String.raw`
<p>Un site doit marcher jour et nuit, même si personne n’est devant l’ordinateur. On le confie au système sous forme de <b>service</b> : un programme qu’il peut démarrer tout seul, surveiller et relancer après une panne, si on le lui demande.</p>
<div class="analogie"><p>Un gardien d’immeuble allume la lumière chaque soir. Si une ampoule claque, il la change. Tu n’as pas à y penser.</p></div>
<p>Sur la plupart des Linux, ce gardien s’appelle <b>systemd</b>. On lui parle avec <code>systemctl</code> :</p>
<table><tr><th>Commande</th><th>Effet</th></tr><tr><td><code>systemctl status site</code></td><td>montre l’état du service « site »</td></tr><tr><td><code>sudo systemctl restart site</code></td><td>l’arrête puis le relance</td></tr><tr><td><code>sudo systemctl stop site</code></td><td>l’arrête</td></tr><tr><td><code>sudo systemctl start site</code></td><td>le démarre maintenant</td></tr><tr><td><code>sudo systemctl enable site</code></td><td>le fait démarrer à chaque allumage</td></tr></table>
<p><code>start</code> et <code>enable</code> vont ensemble : le premier agit tout de suite, le second pour les prochains allumages.</p>
<p><code>active (running)</code> veut dire « il fonctionne », <code>failed</code> « il a planté ».</p>
<h2>Lire le journal</h2>
<p>Tout ce qu’un service écrit va dans un journal :</p>
<pre>journalctl -u site -n 20</pre>
<p><code>-u site</code> choisit le service, <code>-n 20</code> montre les 20 dernières lignes. La cause d’une panne s’y trouve le plus souvent.</p>
<p>Windows a l’équivalent : ses propres services, et le Planificateur de tâches.</p>`,
  ateliers: [{ id: 'relancer', type: 'terminal', systeme: 'linux', titre: 'Un site arrêté', consigne: '<p><code>curl http://localhost:3000</code> demande la page au site. Essaie : personne ne répond. Regarde l’état du service <code>site</code>, démarre-le, puis vérifie avec <code>curl</code>.</p>',
    indice: '<code>systemctl status site</code>, puis <code>sudo systemctl start site</code>, puis <code>curl http://localhost:3000</code>.',
    machine: { services: { site: { etat: 'inactive', port: 3000, reponse: '<h1>Bienvenue</h1>', journal: ['Service démarré', 'Service arrêté'] } } },
    solution: ['curl http://localhost:3000', 'systemctl status site', 'sudo systemctl start site', 'curl http://localhost:3000'], peutEchouer: true, attendu: [{ service: ['site', 'active'] }, { affiche: 'Bienvenue' }] }],
  pieges: String.raw`<ul><li><b>Redémarrer sans lire le journal.</b> Si la cause est toujours là, la panne revient.</li>
<li><b>« Active » ne veut pas dire « tout marche ».</b> Le programme tourne, mais le site peut répondre par une erreur. Vérifie en l’ouvrant.</li></ul>`,
  questions: [
    { id: 'role', q: 'Quel est l’intérêt d’un service ?', choix: ['Il démarre seul et peut être relancé après une panne', 'Il rend le programme gratuit', 'Il cache le programme'], bonne: 0, explication: 'Le système s’en occupe, même sans personne devant l’écran.' },
    { id: 'failed', q: 'Un service est <code>failed</code>. Que fais-tu d’abord ?', choix: ['Je réinstalle Linux', 'Je lis son journal', 'Je le supprime'], bonne: 1, explication: 'Les dernières lignes disent souvent pourquoi il s’est arrêté.' },
    { id: 'sudo', q: 'Pourquoi <code>sudo</code> devant <code>systemctl restart</code> ?', choix: ['Pour aller plus vite', 'Parce qu’il faut les droits d’administrateur', 'Pour voir le journal'], bonne: 1, explication: 'Arrêter ou démarrer un service agit sur toute la machine. Regarder son état, non.' }
  ],
  retenir: ['Un service est surveillé par le système.', '<code>systemctl</code> agit, <code>journalctl</code> raconte.', 'Lis le journal avant de redémarrer.']
});
