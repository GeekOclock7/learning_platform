COURS.registre.chapitre({
  id: 'apparence', projet: 'site-notation', titre: 'L’apparence',
  resume: 'Tu sauras comment quelques couleurs nommées donnent son style à tout un site.',
  notions: ['css-adaptable', 'mise-en-forme-css', 'accessibilite', 'site-installable', 'entetes-securite'],
  exemples: {
    'css-adaptable': { section: 'des-couleurs-avec-un-role', texte: 'des couleurs nommées, deux thèmes.' },
    'mise-en-forme-css': { section: 'des-couleurs-avec-un-role', texte: 'les petites classes de Tailwind, en vrai.' },
    'accessibilite': { section: 'utilisable-par-tous', texte: 'une galerie qui se pilote au clavier et au doigt.' },
    'site-installable': { section: 'utilisable-par-tous', texte: 'le site ajouté à l’écran d’accueil.' },
    'entetes-securite': { section: 'une-consigne-a-ne-pas-oublier', texte: 'un nouveau service bloqué par la liste du navigateur.' }
  },
  html: String.raw`
<h2>Des couleurs avec un rôle</h2>
<p>Le style s’inspire des menus de jeux vidéo : un fond presque noir et une couleur vive. Chaque couleur a un <b>rôle</b>, pas seulement une teinte. Extrait réel, raccourci :</p>
<pre>:root {
  --bg: #0a0a0c;
  --accent: #ffd60a;
  --heart: #ff4fb0;
  --good: #2ee38a;
  --bad: #ff5468;
}</pre><ul><li><code>--accent</code>, un jaune vif, signale ce qui se clique ;</li>
<li><code>--heart</code>, un rose, est réservé au coup de cœur ;</li>
<li><code>--good</code> et <code>--bad</code> servent aux notes ; celles du milieu ont leur propre jaune, plus doux que celui des boutons.</li></ul>
<p>Quand une couleur n’a qu’un seul sens, le visiteur l’apprend sans y penser. Le reste de la mise en page utilise Tailwind.</p>
<h2>Clair ou sombre</h2>
<p>Le thème sombre est celui de départ. Le bouton change un attribut sur la page, et retient ton choix :</p>
<pre>document.documentElement.dataset.theme = next;
try { localStorage.setItem("theme", next); } catch {}</pre>
<p>Le <code>try</code> est utile : certains navigateurs refusent cette mémoire. Le thème change quand même, il sera seulement oublié.</p>
<p>Un tout petit script relit ce choix <b>avant</b> d’afficher la page. Sans lui, un visiteur en thème clair verrait un éclair noir à chaque page.</p>
<h2>Utilisable par tous</h2>
<ul><li>Les boutons sans texte ont un nom pour les lecteurs d’écran.</li>
<li>La galerie d’images se pilote à la souris, au doigt et au clavier : Échap pour fermer, les flèches pour avancer.</li>
<li>Une note montre toujours son nombre : la couleur ne fait que l’aider.</li>
<li>Un manifeste permet d’ajouter le site à l’écran d’accueil du téléphone.</li></ul>
<h2>Une consigne à ne pas oublier</h2>
<p>Le site envoie au navigateur la liste des sources autorisées, la CSP. Ajouter un nouveau service, une police ou un outil de mesure, demande donc de compléter cette liste. Sinon, le navigateur le bloque, et rien ne s’affiche. Après chaque ajout, on ouvre la page et on regarde la console du navigateur.</p>`,
  ateliers: [],
  questions: [
    { id: 'jaune', q: 'Que signale le jaune vif sur ce site ?', choix: ['Une erreur', 'Ce qui se clique', 'Le coup de cœur'], bonne: 1, explication: 'C’est son seul rôle.' },
    { id: 'flash', q: 'Pourquoi lire le thème avant d’afficher la page ?', choix: ['Pour éviter un éclair de la mauvaise couleur', 'Pour gagner de la place', 'Pour le partager'], bonne: 0, explication: 'Sinon, la page s’affiche d’abord dans le thème de départ.' },
    { id: 'couleur', q: 'Une note est toujours affichée avec son nombre, pas seulement avec une couleur.', vf: true, explication: 'Certaines personnes distinguent mal les couleurs.' }
  ]
});
