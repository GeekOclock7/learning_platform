COURS.registre.notion({
  id: 'memoire-pleine', titre: 'Quand la mémoire déborde', synonymes: ['swap', 'fuite mémoire', 'out of memory', 'noyau', 'limite de mémoire'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '8 min', avant: ['materiel', 'service'],
  resume: 'Tu sauras reconnaître une fuite mémoire et comprendre pourquoi une machine devient soudain très lente.',
  html: String.raw`
<p>Chaque programme occupe de la mémoire vive. Que se passe-t-il quand il n’en reste plus ?</p>
<h2>Le débordement : le swap</h2>
<p>Le système déplace sur le disque ce qui sert le moins. Cet espace s’appelle le <b>swap</b>, ou mémoire d’échange. Tout continue, mais le disque est bien plus lent. Si le système passe son temps à échanger, la machine paraît figée. Sous Linux, <code>free -m</code> montre la mémoire et le swap utilisés, et <code>uptime</code> dit depuis quand la machine est allumée.</p>
<div class="analogie"><p>Ton bureau est plein. Tu poses des dossiers dans la cave. Tu as de la place, mais chaque recherche demande un aller-retour dans l’escalier.</p></div>
<h2>La dernière extrémité</h2>
<p>S’il n’y a vraiment plus rien, le <b>noyau</b> choisit un programme et l’arrête. Le noyau est le cœur du système : il partage le matériel entre les programmes. Le journal parle alors d’<i>out of memory</i>, « plus de mémoire ».</p>
<h2>La fuite mémoire</h2>
<p>Un programme bien écrit rend la mémoire dont il n’a plus besoin. S’il garde tout, sans fin, c’est une <b>fuite</b>. Elle a une signature : la mémoire monte sans redescendre, et l’arrêt revient à <b>intervalles réguliers</b>.</p>
<pre>const vues = [];
function recevoir(page) {
  vues.push(page);   // jamais vidée : la liste grandit pour toujours
}</pre>
<p>La correction : fixer une taille maximale et retirer le plus ancien.</p>
<h2>Limiter les dégâts</h2>
<p>On peut donner un <b>plafond</b> à un service. Avec systemd, c’est une ligne de sa description, comme <code>MemoryMax=700M</code>. S’il déborde, lui seul est arrêté puis relancé. Le reste de la machine continue.</p>`,
  ateliers: [
    { id: 'boucher', type: 'javascript', titre: 'Boucher la fuite', consigne: '<p>Cette liste grandit sans fin. Garde seulement les <b>3 dernières</b> pages : quand il y en a plus, retire la plus ancienne.</p>', indice: 'Après <code>push</code>, ajoute <code>if (vues.length &gt; 3) { vues.shift(); }</code>', depart: 'const vues = [];\n\nfunction recevoir(page) {\n  vues.push(page);\n}\n\nfor (let i = 1; i <= 10; i++) { recevoir("page " + i); }\nconsole.log(vues);', solution: 'const vues = [];\n\nfunction recevoir(page) {\n  vues.push(page);\n  if (vues.length > 3) { vues.shift(); }\n}\n\nfor (let i = 1; i <= 10; i++) { recevoir("page " + i); }\nconsole.log(vues);', attendu: { tests: [{ expression: 'vues.length', vaut: 3, message: 'La liste devrait garder 3 pages.' }, { expression: 'vues[vues.length - 1]', vaut: 'page 10', message: 'La page la plus récente doit être gardée.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Relancer chaque nuit et oublier la cause.</b> C’est un pansement utile, mais la fuite est toujours là.</li>
<li><b>Ajouter du swap pour réparer une lenteur.</b> Il évite l’arrêt, pas la lenteur.</li></ul>`,
  questions: [
    { id: 'swap', q: 'Pourquoi une machine qui utilise beaucoup le swap est-elle lente ?', choix: ['Le processeur est éteint', 'Le disque est bien plus lent que la mémoire', 'Le réseau est coupé'], bonne: 1, explication: 'Chaque donnée déplacée demande un aller-retour.' },
    { id: 'fuite', q: 'Un programme s’arrête toutes les deux heures, très régulièrement. À quoi penser ?', choix: ['À une fuite mémoire', 'À un virus', 'À un mot de passe faux'], bonne: 0, explication: 'Quelque chose se remplit à vitesse constante.' },
    { id: 'plafond', q: 'À quoi sert un plafond de mémoire sur un service ?', choix: ['À l’accélérer', 'À économiser du disque', 'À protéger le reste de la machine'], bonne: 2, explication: 'Seul le service qui déborde est arrêté.' }
  ],
  retenir: ['Le swap évite l’arrêt, au prix d’une grande lenteur.', 'Une fuite : la mémoire monte et ne redescend jamais.', 'Un plafond protège le reste de la machine.']
});
