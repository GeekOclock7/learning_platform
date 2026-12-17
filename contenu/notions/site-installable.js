COURS.registre.notion({
  id: 'site-installable', titre: 'Un site sur l’écran d’accueil', synonymes: ['pwa', 'manifeste', 'application web', 'écran d’accueil'],
  theme: 'page-web', niveau: 'débutant', duree: '5 min', avant: ['page-html', 'json'],
  resume: 'Tu sauras comment un site s’ajoute à un téléphone, avec son nom et son icône.',
  html: String.raw`
<p>Une application se télécharge dans un magasin. Un site, lui, s’ouvre dans le navigateur. Entre les deux, il existe une solution simple : un site <b>installable</b>, aussi appelé <b>PWA</b>.</p>
<p>Il suffit d’un petit fichier JSON, le <b>manifeste</b>, relié à la page par la ligne <code>&lt;link rel="manifest" href="/manifest.json"&gt;</code> :</p>
<pre>{
  "name": "Mes recettes",
  "short_name": "Recettes",
  "start_url": "/",
  "display": "standalone",
  "icons": [{ "src": "/icone.png", "sizes": "512x512" }]
}</pre>
<ul><li><code>name</code> et <code>short_name</code> : le nom complet, et celui sous l’icône ;</li><li><code>start_url</code> : la page ouverte au départ ;</li><li><code>display: "standalone"</code> : sans la barre d’adresse, comme une application ;</li><li><code>icons</code> : les images de l’icône.</li></ul>
<div class="analogie"><p>Le manifeste est la carte de visite du site. Le téléphone la lit pour fabriquer un raccourci.</p></div>
<p>Le site doit être servi en HTTPS. Le visiteur choisit ensuite « Ajouter à l’écran d’accueil ». Les mots exacts changent selon le téléphone.</p>
<h2>Et sans connexion ?</h2>
<p>Le manifeste seul ne permet pas de marcher hors ligne. Il faut pour cela un programme de plus, qui garde des copies des pages. À utiliser avec prudence : un prix ou un horaire ancien peut tromper.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Oublier <code>start_url</code>.</b> Le site s’ouvre alors sur la page d’où il a été ajouté, pas sur l’accueil.</li>
<li><b>Une seule petite icône.</b> Elle devient floue sur un écran récent.</li></ul>`,
  questions: [
    { id: 'magasin', q: 'Il faut passer par un magasin d’applications pour installer un site.', vf: false, explication: 'Le navigateur suffit.' },
    { id: 'depart', q: 'Que choisit <code>start_url</code> ?', choix: ['La page ouverte au départ', 'La couleur du site', 'Le prix'], bonne: 0, explication: 'Le plus souvent, c’est l’accueil.' },
    { id: 'format', q: 'Quel est le format d’un manifeste ?', choix: ['Une image', 'Du JSON', 'Du SQL'], bonne: 1, explication: 'Des noms et des valeurs, entre accolades.' }
  ],
  retenir: ['Un manifeste donne un nom, une icône et une page de départ.', 'Aucun magasin d’applications n’est nécessaire.', 'Marcher hors ligne demande un travail de plus.']
});
