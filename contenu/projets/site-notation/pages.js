COURS.registre.chapitre({
  id: 'pages', projet: 'site-notation', titre: 'Les pages',
  resume: 'Tu sauras pourquoi la plupart des pages sont fabriquées sur le serveur.',
  notions: ['framework-web', 'react', 'graphique-svg', 'page-unique', 'modules'],
  exemples: {
    'framework-web': { section: 'trois-sortes-de-fichiers', texte: 'des pages, des morceaux interactifs et des données.' },
    'react': { section: 'trois-sortes-de-fichiers', texte: 'les rares morceaux qui tournent dans le navigateur.' },
    'graphique-svg': { section: 'un-radar-sans-bibliotheque', texte: 'un graphique dessiné avant d’être envoyé.' },
    'page-unique': { section: 'toujours-a-jour', texte: 'l’autre choix : des pages prêtes plutôt qu’un écran rempli après coup.' },
    'modules': { section: 'ce-que-recoit-un-composant-client', texte: 'un import qui fait échouer la compilation au bon moment.' }
  },
  html: String.raw`
<h2>Trois sortes de fichiers</h2>
<table><tr><th>Sorte</th><th>Exemples</th><th>Où ça tourne</th></tr>
<tr><td>Page</td><td>classement, fiche d’un jeu, article</td><td>sur le serveur</td></tr>
<tr><td>Morceau interactif</td><td>grille de notation, bouton de thème</td><td>aussi dans le navigateur</td></tr>
<tr><td>Route de données</td><td>recherche de jeux, flux RSS</td><td>sur le serveur</td></tr></table>
<p>Le site a une cinquantaine de pages et de routes. La plupart lisent la base et renvoient du HTML tout prêt. Seuls les morceaux qui réagissent à un clic envoient du JavaScript au navigateur.</p>
<h2>Une action qui vérifie tout</h2>
<p>Supprimer un commentaire passe par une action serveur. Voici son principe, réécrit pour le cours :</p>
<pre>async function supprimerCommentaire(numero) {
  const moi = await membreConnecte();          // 1. qui demande ?
  const commentaire = lire(numeroValide(numero)); // 2. la valeur est-elle correcte ?
  if (!commentaire || commentaire.auteur !== moi.id) return; // 3. est-ce le sien ?
  supprimer(commentaire);
  rafraichir(commentaire.jeu);                  // 4. mettre la page à jour
}</pre>
<p>Le bouton n’est visible que sur tes propres commentaires. Cela ne suffit pas : quelqu’un pourrait appeler l’action avec le numéro d’un autre. La troisième ligne est donc la vraie protection.</p>
<h2>Un radar sans bibliothèque</h2>
<p>La fiche d’un jeu montre ses catégories sur un graphique en forme de toile d’araignée, un <b>radar</b>. Au début, il venait d’une bibliothèque d’environ 96 Ko, chargée par chaque visiteur.</p>
<p>Il est maintenant dessiné en SVG <b>sur le serveur</b>. Le visiteur reçoit seulement le dessin, et aucun JavaScript pour lui.</p>
<p>Autre détail important : une catégorie N/A n’a <b>pas d’axe</b>. Un axe à zéro ferait croire à une très mauvaise note. Un graphique aussi peut mentir sans le vouloir.</p>
<h2>Toujours à jour</h2>
<p>Next.js peut fabriquer une page une seule fois, puis servir la même à tous. C’est rapide, mais un nouveau test n’apparaîtrait pas tout de suite. Le site demande donc de refabriquer ces pages à chaque visite :</p>
<pre>export const dynamic = "force-dynamic";</pre>
<p>Avec une petite base locale, cela reste rapide. Un site avec beaucoup plus de visiteurs ferait peut-être un autre choix.</p>
<h2>L’habillage commun</h2>
<p>Un fichier <code>app/layout.tsx</code> enveloppe toutes les pages : polices, métadonnées par défaut, en-tête, pied de page avec les liens légaux. Sur téléphone, une barre d’onglets remplace l’en-tête.</p><p>Il donne aussi la langue à tous les composants grâce à un <b>contexte React</b> :</p><pre>const LangContext = createContext&lt;Lang&gt;(DEFAULT_LANG);
export function useI18n() {
  const lang = useContext(LangContext);
  return { lang, t: &lt;T,&gt;(m: Tr&lt;T&gt;): T =&gt; pick(lang, m) };
}</pre><p>Un composant écrit simplement <code>t({ fr: "Partager", en: "Share" })</code>, sans qu’on lui passe la langue à la main. Un commentaire du fichier prévient aussi : écrire <code>robots: undefined</code> dans une page efface la valeur par défaut.</p>
<h2>Ce que reçoit un composant client</h2>
<p>Tout ce qu’on passe à un composant client part dans la page, même ce qu’il n’affiche pas : on peut le lire dans le code source. La carte de jeu reçoit donc un <b>nouvel objet</b>, avec les seuls champs affichés, jamais le texte privé ni la raison d’un refus. Un test vérifie qu’aucun champ privé ne s’y glisse plus tard.</p><p>Et les fichiers qui touchent à la base commencent par <code>import "server-only";</code> : si un composant client les importe par erreur, la compilation échoue.</p>`,
  ateliers: [],
  questions: [
    { id: 'verifier', q: 'Le bouton « Supprimer » est caché pour les autres membres. Pourquoi vérifier encore sur le serveur ?', choix: ['On peut appeler l’action sans le bouton', 'Le bouton est lent', 'C’est inutile'], bonne: 0, explication: 'Cacher n’est pas protéger.' },
    { id: 'radar', q: 'Pourquoi dessiner le radar sur le serveur ?', choix: ['Il est plus grand', 'Le visiteur télécharge moins de code', 'Le SVG l’exige'], bonne: 1, explication: 'Il reçoit seulement le dessin.' },
    { id: 'axe', q: 'Une catégorie N/A apparaît à zéro sur le radar.', vf: false, explication: 'Elle n’a pas d’axe : zéro serait trompeur.' },
    { id: 'habillage-contexte', q: 'Pourquoi un contexte pour la langue ?', choix: ['Pour la chiffrer', 'Tous les composants en ont besoin, sans la passer partout', 'Pour le référencement'], bonne: 1, explication: 'Chaque composant la lit directement.' },
    { id: 'client-champs', q: 'Pourquoi ne pas passer l’objet complet du test à la carte ?', choix: ['Il contient des champs privés qui partiraient dans la page', 'Il est trop lourd pour React', 'C’est interdit par TypeScript'], bonne: 0, explication: 'Ce qui est passé au client est lisible.' },
    { id: 'client-serveronly', q: 'Que garantit <code>import "server-only"</code> ?', choix: ['Un site plus rapide', 'Un fichier chiffré', 'La compilation échoue si un composant client importe le fichier'], bonne: 2, explication: 'L’erreur arrive avant la mise en ligne.' }
  ]
});
