COURS.registre.notion({
  id: 'demander-donnees', titre: 'Une page qui demande des données', synonymes: ['fetch'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '9 min', avant: ['evenement', 'api', 'asynchrone'],
  resume: 'Tu sauras comment une page se met à jour avec les informations du serveur, sans être rechargée.',
  html: String.raw`
<p>Quand de nouveaux messages apparaissent sans que tu recharges la page, JavaScript a demandé des données au serveur. Il utilise pour cela <code>fetch</code>, « aller chercher ».</p>
<pre>async function charger() {
  const reponse = await fetch("/api/messages");
  const messages = await reponse.json();
  …
}</pre>
<ol><li><code>fetch</code> envoie une demande <a href="#/notion/http">HTTP</a> à cette adresse ;</li><li><code>await</code> attend la réponse, sans bloquer la page ;</li><li><code>reponse.json()</code> transforme le texte <a href="#/notion/json">JSON</a> en liste ou en objet utilisable.</li></ol>
<div class="analogie"><p>Au restaurant, tu ne changes pas de table pour avoir du pain. Tu en demandes, et on te l’apporte pendant que tu continues à manger.</p></div>
<h2>Toujours vérifier</h2>
<p>Le serveur peut répondre par une erreur. <code>reponse.ok</code> vaut <code>true</code> si le code commence par 2 :</p>
<pre>if (!reponse.ok) {
  afficher("Impossible de charger les messages.");
}</pre>
<p>Le signe <code>!</code> veut dire « non » : « si la réponse n’est <i>pas</i> bonne ».</p>
<h2>Envoyer</h2>
<p>Toujours à l’intérieur d’une fonction <code>async</code> :</p>
<pre>await fetch("/api/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ texte: "Bonjour" })
});</pre>
<p><code>method</code> choisit l’action, <code>body</code> contient ce qu’on envoie. <code>JSON.stringify</code> fait l’inverse de <code>json()</code> : il transforme un objet en texte. <code>headers</code> contient des <b>en-têtes</b>, des précisions sur la demande ; ici, « je t’envoie du JSON ».</p>`,
  ateliers: [{ id: 'reponse', type: 'javascript', titre: 'Traiter une réponse', consigne: '<p>Ces cours n’ont pas de serveur : <code>fetch</code> est remplacé ici par une imitation. Corrige la fonction pour qu’elle renvoie <code>"Erreur"</code> quand la réponse n’est pas bonne. Sinon, elle renvoie le nombre de messages.</p>',
    indice: 'Avant de lire le JSON, ajoute : <code>if (!reponse.ok) { return "Erreur"; }</code>',
    depart: '// Imitation du serveur : une adresse marche, l\'autre non\nconst fetch = async (adresse) => adresse === "/api/messages"\n  ? { ok: true, json: async () => ["Salut", "Ça va ?"] }\n  : { ok: false, json: async () => [] };\n\nasync function compter(adresse) {\n  const reponse = await fetch(adresse);\n  const messages = await reponse.json();\n  return messages.length;\n}\n\nconst bon = await compter("/api/messages");\nconst mauvais = await compter("/api/rien");\nconsole.log(bon, mauvais);', solution: 'const fetch = async (adresse) => adresse === "/api/messages"\n  ? { ok: true, json: async () => ["Salut", "Ça va ?"] }\n  : { ok: false, json: async () => [] };\n\nasync function compter(adresse) {\n  const reponse = await fetch(adresse);\n  if (!reponse.ok) {\n    return "Erreur";\n  }\n  const messages = await reponse.json();\n  return messages.length;\n}\n\nconst bon = await compter("/api/messages");\nconst mauvais = await compter("/api/rien");\nconsole.log(bon, mauvais);',
    attendu: { tests: [{ expression: 'bon', vaut: 2, message: 'L’adresse qui marche devrait donner 2 messages.' }, { expression: 'mauvais', vaut: 'Erreur', message: 'L’adresse qui ne marche pas devrait donner "Erreur".' }] } }],
  pieges: String.raw`<ul><li><b><code>fetch</code> ne considère pas 404 comme un échec.</b> Le serveur a répondu, donc tout va bien pour lui. C’est à toi de vérifier <code>reponse.ok</code>.</li>
<li><b>Oublier <code>await</code>.</b> Tu obtiens la promesse d’une réponse, pas la réponse.</li></ul>`,
  questions: [
    { id: 'role', q: 'À quoi sert <code>fetch</code> dans une page ?', choix: ['À recharger la page', 'À demander des données au serveur', 'À dessiner un bouton'], bonne: 1, explication: 'La page peut ensuite changer seulement ce qui est nouveau.' },
    { id: 'erreur', q: 'Le serveur répond 404. Que vaut <code>reponse.ok</code> ?', choix: ['<code>true</code>', '<code>false</code>', '<code>404</code>'], bonne: 1, explication: '<code>ok</code> est vrai seulement pour les codes qui commencent par 2.' },
    { id: 'post', q: 'Pour envoyer un nouveau message, on utilise d’habitude la méthode…', choix: ['<code>GET</code>', '<code>POST</code>', '<code>DELETE</code>'], bonne: 1, explication: '<code>GET</code> sert à lire. <code>POST</code> sert à envoyer.' }
  ],
  retenir: ['<code>fetch</code> demande des données sans recharger la page.', '<code>await</code> attend la réponse, <code>json()</code> la rend utilisable.', 'Vérifie toujours <code>reponse.ok</code>.']
});
