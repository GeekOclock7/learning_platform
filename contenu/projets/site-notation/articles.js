COURS.registre.chapitre({
  id: 'articles', projet: 'site-notation', titre: 'Les articles',
  resume: 'Tu sauras permettre le gras et les liens sans ouvrir la porte au code.',
  notions: ['injection', 'expression-reguliere', 'texte', 'authentification', 'evenement'],
  exemples: {
    'injection': { section: 'une-petite-ecriture-a-soi', texte: 'un texte mis en forme sans jamais accepter de HTML.' },
    'expression-reguliere': { section: 'une-petite-ecriture-a-soi', texte: 'deux étoiles reconnues comme du gras.' },
    'texte': { section: 'relier-un-article-a-un-jeu', texte: 'un titre débarrassé de ses accents.' },
    'authentification': { section: 'du-brouillon-a-la-publication', texte: 'qui peut lire un article pas encore publié.' },
    'evenement': { section: 'compter-une-vraie-lecture', texte: 'écouter visibilitychange pour suspendre un minuteur.' }
  },
  html: String.raw`
<h2>Une petite écriture à soi</h2>
<p>Les testeurs veulent du gras, des titres et des liens. Accepter du HTML serait simple… et dangereux : un script pourrait s’y glisser. Le site a donc sa propre petite écriture :</p>
<pre>## Un titre
Un mot **important** et un [lien](https://exemple.fr)</pre>
<p>Un programme découpe le texte en morceaux, reconnaît ces signes, et React fabrique les éléments. Le HTML tapé par quelqu’un n’est <b>jamais</b> inséré dans la page : il s’affiche comme du texte.</p>
<p>Les liens passent par une liste blanche : seulement <code>http</code> et <code>https</code>, ou une page du site. Dès trois titres, l’article reçoit un sommaire.</p>
<h2>Du brouillon à la publication</h2>
<ol><li>L’auteur écrit un brouillon, que seuls lui et l’administrateur voient.</li>
<li>S’il est « de confiance », il publie.</li>
<li>Sinon, il envoie son texte pour relecture.</li>
<li>L’administrateur publie, ou refuse en expliquant pourquoi.</li></ol>
<p>Un refus sans raison ne sert à rien : l’auteur ne saurait pas quoi corriger.</p>
<h2>Relier un article à un jeu</h2>
<p>Un article peut citer un jeu. Le site le remarque aussi tout seul si le titre du jeu est dans celui de l’article. Mais « Île Perdue ! » et « ile perdue » désignent le même jeu. Le vrai code simplifie donc les deux textes :</p>
<pre>s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ")</pre><ul><li>séparer les lettres et leurs accents, puis retirer les accents ;</li>
<li>tout passer en minuscules ;</li>
<li>remplacer tout le reste par une espace.</li></ul>
<p>Le site cherche ensuite le titre du jeu <b>à l’intérieur</b> de celui de l’article.</p>
<h2>Corriger sans abîmer</h2>
<p>Les fautes d’orthographe sont corrigées par lots. Un fichier liste chaque correction, une personne relit, puis un script les applique. Il suit trois règles prudentes :</p>
<ul><li>un texte n’est remplacé que s’il est présent <b>une seule fois</b> ; sinon, il est passé et signalé ;</li>
<li>tout se fait dans une transaction : tout, ou rien ;</li>
<li>le lot est noté comme fait, pour ne jamais l’appliquer deux fois.</li></ul>
<h2>Compter une vraie lecture</h2>
<p>Une lecture n’est comptée que si la page est <b>visible</b> depuis un petit moment. Un minuteur démarre quand l’onglet est au premier plan, s’arrête s’il passe en arrière-plan, et le signal n’est envoyé qu’une fois. Voici la structure, avec les détails de filtrage retirés :</p><pre>useEffect(() =&gt; {
  let minuteur, envoye = false;
  const armer = () =&gt; {
    clearTimeout(minuteur);
    if (envoye || document.visibilityState !== "visible") return;
    minuteur = setTimeout(() =&gt; {
      envoye = true;
      fetch("/api/articles/" + id + "/vue", { method: "POST", keepalive: true }).catch(() =&gt; {});
    }, DELAI);
  };
  armer();
  document.addEventListener("visibilitychange", armer);
  return () =&gt; { clearTimeout(minuteur); document.removeEventListener("visibilitychange", armer); };
}, [id]);</pre><p><code>keepalive</code> laisse partir la requête même si la page se ferme. Le composant n’affiche rien, n’utilise ni cookie ni stockage, et le serveur fait un tri de plus.</p>`,
  ateliers: [
    { id: 'exercice-gras', type: 'javascript', titre: 'Échapper d’abord, mettre en forme ensuite', consigne: '<p>Version simplifiée pour le cours, qui fabrique du texte. <code>mettreEnForme</code> doit d’abord remplacer <code>&lt;</code> par <code>&amp;lt;</code>, puis changer <code>**mot**</code> en <code>&lt;b&gt;mot&lt;/b&gt;</code>.</p>', indice: 'Ajoute le premier remplacement avant l’autre : <code>texte.replace(/&lt;/g, "&amp;lt;").replace(/\\*\\*(.+?)\\*\\*/g, "&lt;b&gt;$1&lt;/b&gt;")</code>', depart: 'function mettreEnForme(texte) {\n  return texte.replace(/\\*\\*(.+?)\\*\\*/g, "<b>$1</b>");\n}\n\nconsole.log(mettreEnForme("Un mot **important**"));\nconsole.log(mettreEnForme("<script>piege()</script>"));', solution: 'function mettreEnForme(texte) {\n  return texte.replace(/</g, "&lt;").replace(/\\*\\*(.+?)\\*\\*/g, "<b>$1</b>");\n}\n\nconsole.log(mettreEnForme("Un mot **important**"));\nconsole.log(mettreEnForme("<script>piege()</script>"));', attendu: { tests: [{ expression: 'mettreEnForme("Un mot **important**")', vaut: 'Un mot <b>important</b>', message: 'Le mot entre étoiles devrait être en gras.' }, { expression: 'mettreEnForme("<script>").includes("<script>")', vaut: false, message: 'Une balise écrite par quelqu’un ne doit jamais rester telle quelle.' }] }, bravo: 'L’ordre compte : dans l’autre sens, tes propres balises <b> seraient échappées aussi.' }
  ],
  questions: [
    { id: 'gras', q: 'Pourquoi ne pas accepter du HTML dans les articles ?', choix: ['Un script pourrait s’y cacher', 'Le HTML est trop lent', 'Les testeurs ne le connaissent pas'], bonne: 0, explication: 'Le site reconnaît seulement quelques signes simples.' },
    { id: 'brouillon', q: 'Qui voit un brouillon ?', choix: ['Tout le monde', 'Son auteur et l’administrateur', 'Les lecteurs inscrits'], bonne: 1, explication: 'Il n’est public qu’une fois publié.' },
    { id: 'accents', q: 'Retirer les accents aide à comparer deux titres.', vf: true, explication: '« Île » et « ile » deviennent identiques.' },
    { id: 'lecture-visible', q: 'Pourquoi écouter <code>visibilitychange</code> ?', choix: ['Pour suspendre le minuteur quand l’onglet est caché', 'Pour changer la couleur', 'Pour charger les images'], bonne: 0, explication: 'Un onglet en arrière-plan n’est pas lu.' },
    { id: 'lecture-keepalive', q: 'À quoi sert <code>keepalive: true</code> ?', choix: ['À garder la session', 'À laisser partir la requête même si la page se ferme', 'À relancer la requête'], bonne: 1, explication: 'Le signal n’est pas perdu.' }
  ]
});
