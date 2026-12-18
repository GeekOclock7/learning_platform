COURS.registre.chapitre({
  id: 'etre-trouve', projet: 'site-notation', titre: 'Être trouvé et partagé',
  resume: 'Tu sauras ce que le site dit aux moteurs de recherche et aux réseaux sociaux.',
  notions: ['seo', 'mesure-audience', 'donnees-personnelles', 'injection', 'encodage'],
  exemples: {
    'seo': { section: 'parler-aux-moteurs', texte: 'un plan du site, et des pages qui restent à l’écart.' },
    'mesure-audience': { section: 'compter-sans-gener', texte: 'des événements nommés, et une page qui marche sans eux.' },
    'donnees-personnelles': { section: 'compter-les-lectures-d-un-article', texte: 'une empreinte gardée un seul jour, en mémoire.' },
    'injection': { section: 'des-etoiles-dans-les-resultats', texte: 'un signe remplacé pour ne jamais fermer une balise.' },
    'encodage': { section: 'les-boutons-de-partage', texte: 'compter les caractères comme un humain, émojis compris.' }
  },
  html: String.raw`
<h2>Parler aux moteurs</h2>
<ul><li>Le <b>plan du site</b> liste les pages publiques, les tests et les articles publiés ;</li>
<li><code>robots.txt</code> demande d’éviter l’espace de notation, la connexion et la recherche ;</li>
<li>les pages privées portent <code>noindex</code> : elles ne doivent pas apparaître dans les résultats.</li></ul>
<p>Deux adresses peuvent montrer la même comparaison : le jeu 3 face au jeu 7, ou l’inverse. Le site choisit toujours la même, dite <b>canonique</b>, avec le plus petit numéro d’abord. Le moteur ne voit donc qu’une page.</p>
<h2>Des étoiles dans les résultats</h2>
<p>Chaque fiche contient des données structurées : « ceci est un avis, sur ce jeu, avec cette note ». Elles sont écrites en JSON, dans une balise <code>&lt;script&gt;</code>.</p>
<p>Un piège s’y cache. Si un titre contenait <code>&lt;/script&gt;</code>, il fermerait la balise, et la suite serait lue comme du HTML. Le projet remplace donc chaque signe <code>&lt;</code> :</p>
<pre>return JSON.stringify(data).replace(/&lt;/g, "\\u003c");</pre>
<p>Pour JSON, <code>\u003c</code> et <code>&lt;</code> sont le même caractère. Pour le navigateur qui cherche une balise, non.</p>
<h2>Une image par jeu</h2>
<p>Quand tu partages une fiche, l’aperçu montre la jaquette et la note. Cette image est fabriquée par le serveur pour chaque jeu. Les boutons de partage préparent aussi un texte, qui respecte la longueur permise par chaque réseau.</p>
<h2>Compter sans gêner</h2>
<p>Le site compte quelques actions nommées, comme « partage » ou « inscription ». Si l’outil de mesure est absent ou bloqué, il ne se passe rien. Un commentaire du code le résume : « la mesure d’audience ne doit jamais gêner la page ».</p>
<h2>Compter les lectures d’un article</h2>
<p>Chaque article affiche son nombre de lectures. Le serveur ne compte qu’une fois par personne et par jour. Il calcule une empreinte, mélangée à un secret tiré au hasard <b>chaque jour</b>, et la garde seulement en mémoire.</p>
<p>La base reçoit un total, rien d’autre. Le lendemain, il est impossible de relier les visites entre elles.</p>
<h2>Une adresse officielle par langue</h2>
<p>Une seule fonction fabrique, pour n’importe quelle page, l’adresse canonique et les liens vers les autres langues :</p><pre>export function alternates(lang: Lang, path: string) {
  const languages: Record&lt;string, string&gt; = {};
  for (const l of LOCALES) languages[HTML_LANG[l]] = localePath(l, path);
  languages["x-default"] = path;
  return { canonical: localePath(lang, path), languages };
}</pre><p>Chaque langue est sa propre canonique, et <code>x-default</code> pointe vers l’adresse sans préfixe de langue. Le plan du site reprend ces liens, en écrivant chaque <code>&amp;</code> sous la forme <code>&amp;amp;</code>, comme l’exige le XML.</p>
<h2>L’image d’aperçu</h2>
<p>Quand on partage une page, les messageries affichent une vignette. Le serveur la <b>dessine</b> lui-même, en 1 200 × 630 pixels, avec une police fournie, car le moteur d’image n’a pas de police grasse par défaut. Le logo et le nom tiennent dans le carré central : certaines plateformes recadrent l’image en carré. La police est sous licence libre, et son fichier de licence l’accompagne.</p>
<h2>Les boutons de partage</h2>
<p>Le bouton « Partager » essaie d’abord le menu de partage du téléphone, puis la copie du lien, puis, en dernier recours, une fenêtre où copier à la main. L’adresse partagée est nettoyée de ses paramètres.</p><p>Des messages préremplis sont préparés pour deux réseaux, chacun avec sa limite. Pour compter les caractères comme un humain, un émoji valant 1, le site compte des graphèmes :</p><pre>[...new Intl.Segmenter("fr", { granularity: "grapheme" }).segment(text)].length</pre><p>Les liens vers les réseaux sont de simples adresses : aucun script de ces réseaux n’est chargé, donc aucun pistage.</p>
<h2>Les pages légales</h2>
<p>Mentions légales, confidentialité et conditions d’utilisation partagent une même mise en page, avec une date de mise à jour visible. La politique de confidentialité suit le plan attendu par le RGPD, le règlement européen sur les données personnelles : responsable, données et raisons, cookies, mesure d’audience, destinataires, durées de conservation, droits. En anglais, un avertissement précise que la version française fait foi. Les liens sont dans le pied de toutes les pages.</p>`,
  ateliers: [],
  questions: [
    { id: 'etoiles', q: 'À quoi servent les données structurées ?', choix: ['À décrire la page aux moteurs', 'À décorer la page', 'À protéger la page'], bonne: 0, explication: 'Elles disent qu’il s’agit d’un avis, avec sa note.' },
    { id: 'prive', q: 'Le site garde l’adresse IP de chaque lecteur d’un article.', vf: false, explication: 'Il garde une empreinte en mémoire, un seul jour, et un total en base.' },
    { id: 'script', q: 'Pourquoi remplacer <code>&lt;</code> dans ce JSON ?', choix: ['Pour gagner de la place', 'Pour qu’un titre ne puisse pas fermer la balise', 'Pour le traduire'], bonne: 1, explication: 'C’est une protection contre l’injection.' },
    { id: 'canon-defaut', q: 'Que désigne <code>x-default</code> ?', choix: ['La page d’accueil', 'L’adresse sans préfixe de langue', 'La version anglaise'], bonne: 1, explication: 'C’est la version montrée quand aucune langue ne correspond.' },
    { id: 'apercu-carre', q: 'Pourquoi garder le visuel de l’aperçu dans le carré central ?', choix: ['Certaines plateformes recadrent l’image en carré', 'Pour alléger l’image', 'Par goût'], bonne: 0, explication: 'Rien d’important n’est coupé.' },
    { id: 'partage-segmenter', q: 'Pourquoi <code>Intl.Segmenter</code> plutôt que <code>length</code> ?', choix: ['C’est plus court', 'C’est plus rapide', '<code>length</code> peut compter un émoji pour plusieurs'], bonne: 2, explication: 'On compte ce que voit un humain.' },
    { id: 'legal-pied', q: 'Où un visiteur trouve-t-il les pages légales ?', choix: ['Dans le pied de toutes les pages', 'Dans un e-mail', 'Nulle part'], bonne: 0, explication: 'Elles sont toujours à un clic.' }
  ]
});
