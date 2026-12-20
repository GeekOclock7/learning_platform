COURS.registre.notion({
  id: 'conteneurs', titre: 'Les conteneurs (Docker)', synonymes: ['conteneur', 'Docker', 'image Docker', 'Dockerfile', 'docker compose'],
  theme: 'exploitation', niveau: 'avancé', duree: '9 min', avant: ['virtualisation', 'service', 'installer-logiciel'],
  resume: 'Tu sauras ce qu’est un conteneur, en quoi il diffère d’une machine virtuelle, et lire un petit fichier Docker.',
  html: String.raw`
<p>« Chez moi, ça marche ! » Un programme a besoin d’une version précise de Node.js, de bibliothèques, de réglages. Sur une autre machine, il manque toujours quelque chose. Un <b>conteneur</b> emballe le programme <b>avec tout ce dont il a besoin</b>, ses <b>dépendances</b> : bibliothèques, outils, réglages, pour qu’il tourne pareil partout.</p>
<div class="analogie"><p>Le conteneur de bateau : quel que soit son contenu, il a la même forme, et chaque port sait le charger. Peu importe le navire, la marchandise arrive intacte.</p></div>
<h2>Plus léger qu’une machine virtuelle</h2>
<table><tr><th></th><th>Machine virtuelle</th><th>Conteneur</th></tr><tr><td>Contient</td><td>un système complet</td><td>le programme et ses dépendances</td></tr><tr><td>Démarre en</td><td>une minute environ</td><td>une seconde environ</td></tr><tr><td>Taille</td><td>plusieurs Go</td><td>souvent quelques centaines de Mo</td></tr></table>
<p>Les conteneurs partagent le <b>noyau</b> du système qui les accueille, c’est-à-dire le cœur qui gère la mémoire et les programmes, au lieu d’en simuler un chacun. On peut donc en faire tourner beaucoup sur une seule machine. Sous Windows et macOS, Docker Desktop les fait tourner dans une petite machine virtuelle Linux.</p>
<h2>Image et conteneur</h2>
<p>Une <b>image</b> est le modèle, figé. Un <b>conteneur</b> est une image en train de tourner. Une image se décrit dans un fichier <code>Dockerfile</code> :</p>
<pre>FROM node:24
WORKDIR /app
COPY . .
RUN npm ci
CMD ["node", "serveur.js"]</pre>
<p>Le point de <code>docker build -t mon-site .</code>, plus bas, veut dire « le dossier actuel ». Lis le fichier de haut en bas : partir d’une image qui contient Node.js 24, se placer dans <code>/app</code>, copier le projet, installer les bibliothèques, puis lancer le serveur.</p>
<pre>docker build -t mon-site .              # fabrique l’image
docker run -p 3000:3000 mon-site       # lance un conteneur, port 3000</pre>
<h2>Les données à part</h2>
<p>Un conteneur est jetable : on le supprime et on en relance un neuf à chaque mise à jour. Ce qu’il a écrit à l’intérieur disparaît avec lui. Une base de données se range donc dans un <b>volume</b>, un dossier gardé en dehors du conteneur.</p>
<p>Quand un site a besoin de plusieurs conteneurs (le site, une base, un cache), un fichier <code>docker-compose.yml</code> les décrit ensemble, et <code>docker compose up</code> les lance d’un coup.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Ranger ses données dans le conteneur.</b> Elles disparaissent à la mise à jour suivante. Utilise un volume.</li>
<li><b>Mettre des secrets dans l’image.</b> Quiconque récupère l’image les lit. On les donne au lancement, comme réglages.</li></ul>`,
  questions: [
    { id: 'difference', q: 'Quelle différence avec une machine virtuelle ?', choix: ['Aucune', 'Le conteneur partage le noyau du système et ne simule pas un ordinateur entier', 'Le conteneur est plus lent'], bonne: 1, explication: 'C’est pour cela qu’il est léger et rapide.' },
    { id: 'image', q: 'Qu’est-ce qu’une image Docker ?', choix: ['Le modèle figé à partir duquel on lance des conteneurs', 'Une photo du site', 'Un conteneur arrêté'], bonne: 0, explication: 'Elle se décrit dans un Dockerfile.' },
    { id: 'donnees', q: 'On peut garder une base de données à l’intérieur du conteneur sans risque.', vf: false, explication: 'Elle disparaît quand on remplace le conteneur. On la met dans un volume.' }
  ],
  retenir: ['Un conteneur emballe un programme avec tout ce dont il a besoin.', 'Une image est le modèle, un conteneur est une image qui tourne.', 'Les données vont dans un volume, hors du conteneur.']
});
