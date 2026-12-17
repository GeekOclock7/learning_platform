COURS.registre.chapitre({
  id: 'images', projet: 'pokebot', titre: 'Comparer deux photos',
  resume: 'Tu sauras comment un programme reconnaît la même carte sur deux photos, et pourquoi ce travail se fait à part.',
  notions: ['asynchrone', 'tache-de-fond', 'comparer-images', 'fils-travail', 'demandes-piegees', 'gerer-erreurs'],
  exemples: {
    asynchrone: { section: 'un-deuxieme-cuisinier', texte: 'un calcul lourd confié à un autre fil pour ne pas figer le site.' },
    'tache-de-fond': { section: 'se-reposer-aussi', texte: 'un travailleur qui s’arrête quand il n’a plus rien à faire.' },
    'comparer-images': { section: 'chercher-des-details', texte: 'reconnaître une carte posée de travers sur une table.' },
    'fils-travail': { section: 'les-messages-entre-les-deux-fils', texte: 'le trajet d’une demande entre le site et son worker.' },
    'demandes-piegees': { section: 'une-adresse-qui-peut-mentir', texte: 'une image qui pourrait mener à une page interne.' },
    'gerer-erreurs': { section: 'je-ne-sais-pas-n-est-pas-non', texte: 'pourquoi une photo illisible donne null, et pas 0 %.' }
  },
  html: String.raw`
<p>Un titre peut être faux ou trompeur. La photo aide à vérifier. PokéBot compare celle de l’annonce avec l’image officielle de la carte.</p>
<h2>Une première idée qui échoue</h2>
<p>La première version comparait les couleurs, zone par zone. Elle donnait entre 56 et 73 % de ressemblance à <b>toutes</b> les annonces, bonnes ou mauvaises. Sur une vraie photo, la carte est penchée, dans une pochette, posée sur une table.</p>
<p>C’est une leçon précieuse : une méthode se juge sur de vrais exemples, les bons comme les mauvais. Un score qui ne sépare pas les deux ne sert à rien.</p>
<h2>Deux autres essais</h2>
<p>Des programmes d’intelligence artificielle capables de décrire une photo ont aussi été essayés. Ils reconnaissaient bien « une carte Pokémon », mais confondaient deux illustrations différentes. Une méthode plus ancienne et plus légère a mieux marché. Le plus moderne n’est pas toujours le plus adapté.</p>
<h2>Chercher des détails</h2>
<p>La méthode actuelle utilise <b>OpenCV</b>, une bibliothèque de traitement d’images :</p>
<ol><li>repérer dans chaque image des détails reconnaissables : un coin, un œil, un symbole ;</li><li>relier les détails qui se ressemblent d’une image à l’autre ;</li><li>vérifier qu’ils sont tous <b>décalés de la même façon</b> ;</li><li>compter ceux qui respectent cette règle.</li></ol>
<p>Imagine la même carte posée droite, puis de travers. Tous ses détails tournent ensemble. Deux cartes différentes ont parfois un détail en commun, mais sans cette cohérence.</p>
<h2>Les réglages de la comparaison</h2>
<pre>const MAX_SIDE = 600;          // taille de travail, en pixels
const ORB_FEATURES = 1500;     // nombre maximal de détails
const LOWE_RATIO = 0.75;
const FULL_SCORE_INLIERS = 30; // 30 détails concordants = 100 %</pre><ul><li>L’image est réduite et passée en gris par la bibliothèque <code>sharp</code> : le calcul est bien plus rapide ;</li><li><code>LOWE_RATIO</code> écarte les correspondances ambiguës : un détail n’est gardé que si sa meilleure ressemblance est nettement meilleure que la deuxième ;</li><li>les détails bien disposés s’appellent des <b>inliers</b>, ceux qui « sont dans le rang ».</li></ul>
<h2>Deux mesures, la meilleure gagne</h2>
<p>Le programme compare l’illustration seule, puis la carte entière. Le cadre et les textes se ressemblent sur toutes les cartes d’une série : il exige donc deux fois plus de détails pour la carte entière. Le score final est le meilleur des deux.</p>
<h2>Choisir les limites</h2>
<table><tr><th>Score</th><th>Usage</th></tr><tr><td>moins de 30 %</td><td>la vente peut être écartée</td></tr><tr><td>50 % et plus</td><td>l’alerte dit « même visuel »</td></tr><tr><td>60 % et plus</td><td>exigé quand le titre ne donne pas de numéro et que le nom est ambigu</td></tr></table><p>La limite basse est volontairement douce. Une bonne carte derrière un étui brillant peut tomber à 45 %. Mieux vaut laisser passer un doute que perdre de vraies ventes.</p><p>La méthode a ses faiblesses : cartes dorées, photos floues, plusieurs cartes ensemble. La photo reste donc un indice parmi d’autres, avec le titre, le numéro, la langue et le prix.</p>
<h2>Un deuxième cuisinier</h2>
<p>Ce calcul prenait plus d’une seconde sur la petite machine. Comme Node.js n’a qu’un fil pour ton code, tout le site s’arrêtait pendant ce temps. <code>await</code> n’y change rien : ce n’est pas une attente, c’est un vrai travail.</p>
<p>La solution est un <b>worker</b>, un deuxième fil séparé du premier. Le site lui envoie deux images, continue à servir les visiteurs, et reçoit le score plus tard. Ces cours font pareil : ton code JavaScript tourne dans un worker, ce qui permet de l’arrêter s’il ne finit pas.</p>
<h2>Les messages entre les deux fils</h2>
<pre>Fil principal                      Worker
  met la demande en file
  { id, référence, photo } ─────►  télécharge, compare
  ◄───────────── { id, score }
  donne la réponse</pre><p>Le même fichier joue les deux rôles : il regarde d’abord dans quel fil il se trouve. Une seule comparaison se fait à la fois. Au bout de 60 secondes sans réponse, le worker est arrêté, puis recréé. Après cinq pannes, le calcul revient dans le fil principal : plus lent, mais il marche.</p>
<h2>Se reposer aussi</h2>
<p>OpenCV occupe environ 100 Mo de mémoire. Sur une machine qui en a 1 000, c’est beaucoup pour un outil utilisé de temps en temps. Le worker s’arrête donc après 3 minutes sans travail, et redémarre au besoin.</p>
<h2>« Je ne sais pas » n’est pas « non »</h2>
<p>Si l’image est illisible, le résultat est <code>null</code>, pas 0 %. Zéro voudrait dire « ces cartes sont différentes » et ferait refuser la vente. <code>null</code> veut dire « je n’ai pas pu comparer ». Confondre les deux ferait perdre de bonnes ventes.</p>
<h2>Une adresse qui peut mentir</h2>
<p>L’image est téléchargée à partir d’une adresse venue d’une annonce. Cette adresse pourrait <b>renvoyer</b> vers une page interne de la machine. Le serveur refuse donc de suivre les redirections, avec <code>maxRedirects: 0</code>.</p>`,
  ateliers: [{ id: 'null', type: 'javascript', titre: 'Distinguer zéro et inconnu', consigne: '<p><code>score</code> est un pourcentage, ou <code>null</code> si la comparaison est impossible. Renvoie <code>"à vérifier"</code> pour <code>null</code>, <code>"refusée"</code> sous 30, et <code>"acceptée"</code> sinon.</p>', indice: 'Commence par <code>if (score === null)</code>. Attention : en JavaScript, <code>null &lt; 30</code> est vrai !',
    depart: 'function decision(score) {\n  if (score < 30) { return "refusée"; }\n  return "acceptée";\n}\n\nconsole.log(decision(null));\nconsole.log(decision(12));\nconsole.log(decision(80));', solution: 'function decision(score) {\n  if (score === null) { return "à vérifier"; }\n  if (score < 30) { return "refusée"; }\n  return "acceptée";\n}\n\nconsole.log(decision(null));\nconsole.log(decision(12));\nconsole.log(decision(80));',
    attendu: { tests: [{ expression: 'decision(null)', vaut: 'à vérifier', message: 'Une comparaison impossible ne doit pas être refusée.' }, { expression: 'decision(0)', vaut: 'refusée', message: '0 % est un vrai score : la vente doit être refusée.' }, { expression: 'decision(80)', vaut: 'acceptée', message: '80 % devrait être accepté.' }] } }],
  questions: [
    { id: 'couleurs', q: 'Pourquoi la comparaison des couleurs a-t-elle échoué ?', choix: ['Elle donnait presque le même score à tout', 'Elle était trop rapide', 'Les cartes sont en noir et blanc'], bonne: 0, explication: 'Un score utile doit séparer les bons cas des mauvais.' },
    { id: 'worker', q: 'Pourquoi utiliser un worker plutôt que <code>await</code> ?', choix: ['Le calcul occupe vraiment le processeur', 'C’est plus court à écrire', '<code>await</code> est interdit'], bonne: 0, explication: '<code>await</code> aide à attendre une réponse extérieure, pas à calculer.' },
    { id: 'nul', q: 'Que veut dire <code>null</code> ici ?', choix: ['Les images sont différentes', 'La comparaison n’a pas pu être faite', 'Les images sont identiques'], bonne: 1, explication: 'C’est une absence de réponse, pas une réponse négative.' },
    { id: 'seuil', q: 'Pourquoi la limite basse est-elle de 30 % seulement ?', choix: ['Parce que le calcul est faux', 'Pour ne pas perdre de vraies ventes mal photographiées', 'Pour aller plus vite'], bonne: 1, explication: 'Les reflets et les étuis font baisser le score d’une bonne carte.' },
    { id: 'redirection', q: 'Pourquoi refuser les redirections ?', choix: ['Elles pourraient mener à une adresse interne', 'Elles sont lentes', 'Elles abîment l’image'], bonne: 0, explication: 'Le serveur a accès à des pages qu’un inconnu ne doit pas atteindre.' }
  ]
});
