COURS.registre.notion({
  id: 'profilage', titre: 'Trouver ce qui ralentit', synonymes: ['profilage', 'profiler', 'performance', 'console.time'],
  theme: 'programmation', niveau: 'avancé', duree: '7 min', avant: ['fils-travail', 'depannage'],
  resume: 'Tu sauras mesurer où un programme passe son temps, au lieu de deviner.',
  html: String.raw`
<p>Un programme est lent. Tu es sûr que c’est le calcul compliqué ? Souvent, c’est autre chose : une attente, une boucle oubliée. La règle d’or : <b>mesurer avant de corriger</b>.</p>
<h2>Chronométrer</h2>
<pre>console.time("calcul");
faireLeCalcul();
console.timeEnd("calcul");   // calcul : 812 ms</pre>
<p>Simple, et souvent suffisant pour savoir quelle étape est lente.</p>
<h2>Le profilage</h2>
<p>Un <b>profileur</b> note des centaines de fois par seconde ce que fait le programme. À la fin, il montre où le temps est parti, fonction par fonction. Les navigateurs en ont un dans leurs outils (F12, onglet « Performances »), et Node.js aussi.</p>
<div class="analogie"><p>Pour savoir pourquoi tu es en retard le matin, tu notes l’heure à chaque étape. Tu découvres que ce n’est pas la douche, mais la recherche des clés.</p></div>
<h2>Lire un résultat surprenant</h2>
<p>Si le profil montre que le programme ne calculait presque rien pendant une lenteur, il <b>attendait</b> : un disque lent, un réseau, une base occupée. Il faut alors chercher dehors, pas dans le code.</p>
<p>Profiler coûte un peu de puissance. On l’active quand on cherche, puis on l’arrête.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Optimiser au hasard.</b> Tu peux passer une journée à accélérer un morceau qui ne comptait pas.</li>
<li><b>Mesurer une seule fois.</b> Un résultat isolé peut tromper. Répète la mesure.</li></ul>`,
  questions: [
    { id: 'mesurer', q: 'Que faire avant d’optimiser ?', choix: ['Mesurer où passe le temps', 'Réécrire tout le code', 'Acheter un ordinateur'], bonne: 0, explication: 'Sinon, tu risques de corriger le mauvais endroit.' },
    { id: 'vide', q: 'Un profil presque vide pendant une lenteur veut dire…', choix: ['que le code calcule trop', 'que le programme attendait quelque chose', 'que le profileur est cassé'], bonne: 1, explication: 'Disque, réseau ou base : la cause est dehors.' },
    { id: 'permanent', q: 'On laisse un profileur tourner en permanence, au cas où.', vf: false, explication: 'Il coûte de la puissance. On l’active pour chercher.' }
  ],
  retenir: ['Mesure avant de corriger.', 'Un profileur montre où le temps est parti.', 'Peu de calcul pendant une lenteur : le programme attendait.']
});
