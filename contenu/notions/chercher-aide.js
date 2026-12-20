COURS.registre.notion({
  id: 'chercher-aide', titre: 'Bien chercher de l’aide', synonymes: ['message d’erreur', 'documentation', 'poser une question', 'débloquer'],
  theme: 'debuter', niveau: 'débutant', duree: '8 min', avant: ['programme'],
  resume: 'Tu sauras lire un message d’erreur, trouver la bonne documentation et poser une question à laquelle on peut répondre.',
  html: String.raw`
<p>Tout le monde reste bloqué, même les professionnels. La différence, c’est de savoir se débloquer vite. Trois habitudes suffisent.</p>
<h2>1. Lire le message d’erreur, en entier</h2>
<pre>TypeError: Cannot read properties of undefined (reading 'nom')
    at afficher (page.js:12:20)</pre>
<ul><li><b>Le type</b> : <code>TypeError</code>, une valeur n’est pas du type attendu.</li><li><b>Le message</b> : on a voulu lire <code>nom</code> sur quelque chose qui vaut <code>undefined</code>, c’est-à-dire « pas encore défini ».</li><li><b>L’endroit</b> : fichier <code>page.js</code>, ligne 12, colonne 20, dans la fonction <code>afficher</code>.</li></ul>
<p>Souvent, la réponse est déjà là. Ici : l’objet n’existe pas encore à la ligne 12.</p>
<h2>2. Chercher au bon endroit</h2>
<ul><li>Copie le message dans un moteur de recherche, <b>sans</b> tes noms à toi (ta variable, ton fichier) : d’autres ont eu la même erreur.</li><li>Préfère la <b>documentation officielle</b> : MDN, le site de référence de Mozilla, pour HTML, CSS et JavaScript, la documentation de chaque outil ensuite. Vérifie qu’elle correspond à ta version.</li><li>Sur un forum, regarde la date : une réponse de 2015 peut être dépassée.</li></ul>
<h2>3. Poser une bonne question</h2>
<ol><li>Ce que tu veux faire.</li><li>Ce que tu as essayé, avec le code le plus court qui montre le problème.</li><li>Ce que tu attendais, et ce qui se passe vraiment, avec le message d’erreur exact.</li></ol>
<p>« Ça marche pas » ne permet pas de t’aider. Souvent, écrire la question clairement suffit à trouver la réponse soi-même.</p>
<h2>Et une IA ?</h2>
<p>Un assistant de discussion explique très bien un message d’erreur ou un bout de code. Mais il peut se tromper avec assurance : teste ce qu’il propose, et ne lui colle jamais un mot de passe, une clé d’accès à un service ou des données personnelles.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Lire seulement la première ligne de l’erreur.</b> La ligne « at … » dit où chercher.</li>
<li><b>Coller du code trouvé sans le comprendre.</b> Il peut résoudre ton problème… et en créer trois autres. Lis-le, essaie-le.</li></ul>`,
  questions: [
    { id: 'message', q: 'Où un message d’erreur indique-t-il l’endroit du problème ?', choix: ['Nulle part', 'Dans le nom du fichier et le numéro de ligne', 'Dans la couleur'], bonne: 1, explication: 'Par exemple page.js:12.' },
    { id: 'question', q: 'Que doit contenir une bonne question ?', choix: ['Seulement « ça marche pas »', 'Tout le projet', 'Le but, ce qu’on a essayé, et le résultat obtenu avec l’erreur exacte'], bonne: 2, explication: 'Celui qui lit doit pouvoir reproduire le problème.' },
    { id: 'ia', q: 'On peut coller une clé d’API (le mot de passe d’un service) dans un assistant pour qu’il trouve l’erreur plus vite.', vf: false, explication: 'Jamais de secret : remplace-le par un faux.' }
  ],
  retenir: ['Lis l’erreur en entier : type, message, fichier et ligne.', 'Préfère la documentation officielle, et regarde les dates.', 'Une bonne question dit le but, l’essai et le résultat.']
});
