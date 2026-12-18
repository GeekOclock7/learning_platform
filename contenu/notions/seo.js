COURS.registre.notion({
  id: 'seo', titre: 'Être trouvé et bien partagé', synonymes: ['seo', 'référencement', 'sitemap', 'open graph', 'données structurées', 'rss', 'noindex'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '9 min', avant: ['page-html', 'adresse-web', 'json'],
  resume: 'Tu sauras aider un moteur de recherche à comprendre un site, et soigner l’aperçu d’un lien.',
  html: String.raw`
<p>Un moteur de recherche envoie des robots lire les pages, puis les range. Les aider à comprendre ton site s’appelle le <b>référencement</b>, ou <b>SEO</b>. Cela ne remplace pas un bon contenu : cela permet de le trouver.</p>
<h2>Un titre et une description par page</h2>
<pre>&lt;title&gt;Lampe de bureau, 30 euros&lt;/title&gt;
&lt;meta name="description" content="Une lampe réglable, avec photos et avis."&gt;</pre>
<p>Ce sont souvent les deux textes affichés dans les résultats. Chaque page mérite les siens.</p>
<h2>Dire où aller, et où ne pas aller</h2>
<ul><li><code>sitemap.xml</code> est le <b>plan du site</b> : la liste des pages à connaître ;</li><li><code>robots.txt</code> dit aux robots quelles parties ne pas visiter ;</li><li><code>noindex</code>, dans une page, demande de ne pas la montrer dans les résultats.</li></ul>
<div class="analogie"><p>Une boutique a une enseigne, un plan des rayons à l’entrée, et une porte marquée « réservé au personnel ».</p></div>
<h2>Décrire le contenu</h2>
<p>Les <b>données structurées</b> disent au moteur de quoi parle la page : « ceci est un avis, noté 8 sur 10, sur tel livre ». On les écrit dans la page, dans un format nommé <b>JSON-LD</b>. Elles peuvent faire apparaître des étoiles dans les résultats.</p>
<h2>Le lien partagé</h2>
<p>Quand tu envoies un lien, un titre et une image apparaissent. Ils viennent de balises nommées <b>Open Graph</b>, comme <code>og:title</code> et <code>og:image</code>.</p>
<p>Enfin, un <b>flux RSS</b> est un fichier qui liste les dernières publications. Des applications le lisent pour te prévenir d’une nouveauté.</p>
<h2>L’adresse officielle d’une page</h2>
<p>Une même page peut répondre à plusieurs adresses : avec ou sans paramètre, avec ou sans barre finale. Pour que le moteur de recherche n’en garde qu’une, la page l’indique :</p>
<pre>&lt;link rel="canonical" href="https://exemple.fr/jeux/42"&gt;</pre>
<p>C’est l’adresse <b>canonique</b>. Pour un site en plusieurs langues, chaque version est sa propre canonique, et des liens <code>hreflang</code> relient les versions entre elles. La valeur spéciale <code>x-default</code> désigne la version à montrer quand aucune langue ne correspond.</p>
<p>Le plan du site, <code>sitemap.xml</code>, est écrit en XML : un <code>&amp;</code> seul y est une erreur, il s’écrit <code>&amp;amp;</code>.</p>`,
  ateliers: [
    { id: 'balises', type: 'page', titre: 'Présenter une page', consigne: '<p>Cette page n’a pas de présentation. Donne-lui un <b>titre</b> (au moins 10 signes) et une <b>description</b> de 160 signes au plus.</p>', indice: '<code>&lt;title&gt;Recette de la tarte aux pommes&lt;/title&gt;</code> et <code>&lt;meta name="description" content="Une tarte simple, prête en une heure."&gt;</code>', depart: '<title></title>\n<meta name="description" content="">\n<h1>Tarte aux pommes</h1>', solution: '<title>Recette de la tarte aux pommes</title>\n<meta name="description" content="Une tarte simple, prête en une heure, avec trois ingrédients.">\n<h1>Tarte aux pommes</h1>', attendu: { tests: [{ expression: 'document.querySelector("title").textContent.trim().length >= 10', vaut: true, message: 'Le titre devrait avoir au moins 10 signes.' }, { expression: '(() => { const d = document.querySelector("meta[name=description]").content.trim().length; return d >= 10 && d <= 160; })()', vaut: true, message: 'La description devrait avoir entre 10 et 160 signes.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Protéger une page avec <code>robots.txt</code>.</b> Ce fichier est public et seulement indicatif. Il montre même où regarder. Une page privée demande une connexion.</li>
<li><b>Donner le même titre partout.</b> Ni le moteur ni le visiteur ne savent quelle page choisir.</li></ul>`,
  questions: [
    { id: 'plan', q: 'À quoi sert <code>sitemap.xml</code> ?', choix: ['À lister les pages du site', 'À dessiner le site', 'À bloquer les visiteurs'], bonne: 0, explication: 'C’est un plan pour les moteurs de recherche.' },
    { id: 'cacher', q: '<code>robots.txt</code> empêche vraiment un inconnu d’ouvrir une page.', vf: false, explication: 'C’est une consigne. Seule une vérification sur le serveur protège.' },
    { id: 'partage', q: 'Quelles balises choisissent l’image d’un lien partagé ?', choix: ['Les balises <code>h1</code>', 'Les balises Open Graph', 'Les balises <code>p</code>'], bonne: 1, explication: 'Par exemple <code>og:image</code>.' }
  ],
  retenir: ['Un titre et une description propres à chaque page.', 'Le plan du site aide, <code>robots.txt</code> ne protège pas.', 'Open Graph soigne l’aperçu d’un lien partagé.']
});
