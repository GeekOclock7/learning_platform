COURS.registre.chapitre({
  id: 'cote', projet: 'pokebot', titre: 'Le calcul de la cote',
  resume: 'Tu sauras comment une liste de ventes en désordre devient un prix fiable.',
  notions: ['mediane', 'expression-reguliere', 'liste', 'boucle', 'objet', 'texte', 'dichotomie', 'dispersion', 'graphique-svg'],
  exemples: {
    mediane: { section: 'la-valeur-du-milieu', texte: 'la vraie fonction qui calcule le prix d’une carte.' },
    'expression-reguliere': { section: 'ecarter-ce-qui-ne-compte-pas', texte: 'un motif repère les lots et les fausses cartes dans les titres.' },
    liste: { section: 'la-valeur-du-milieu', texte: 'une liste de prix triée, dont on prend le milieu.' },
    boucle: { section: 'choisir-la-bonne-periode', texte: 'essayer 3 jours, puis 7, puis 14, jusqu’à avoir assez de ventes.' },
    objet: { section: 'le-resultat', texte: 'un prix, une période et un nombre de ventes réunis dans une fiche.' },
    'texte': { section: 'retrouver-les-ventes-de-la-bonne-carte', texte: 'des numéros et des noms écrits de dix façons, ramenés à une seule.' },
    'dichotomie': { section: 'retirer-les-frais', texte: 'retrouver un prix sans ses frais, en coupant en deux 50 fois.' },
    'dispersion': { section: 'ecarter-un-prix-etrange', texte: 'la vraie règle qui retire un prix de 30 euros parmi des prix de 12.' },
    'graphique-svg': { section: 'la-courbe', texte: 'l’évolution d’un prix, dessinée dans le navigateur.' }
  },
  html: String.raw`
<p>La <b>cote</b> répond à une question : combien vaut aujourd’hui cette carte, dans sa version française ? PokéBot part des ventes qu’il a lui-même enregistrées. Tout le calcul est dans un fichier, <code>cote.js</code>, qui ne va jamais sur Internet : on lui donne des ventes, il rend des chiffres. C’est ce qui le rend facile à vérifier.</p>
<h2>Les mots des collectionneurs</h2>
<table><tr><th>Mot</th><th>Sens</th></tr><tr><td>Variante</td><td>une version de la même carte : normale, <i>reverse</i> (le fond brille), <i>holo</i> (l’illustration brille), à tampon, première édition</td></tr><tr><td>État</td><td>l’usure, de <i>Mint</i> (parfaite) et <i>Near Mint</i> (presque parfaite) jusqu’à <i>Poor</i> (très abîmée)</td></tr><tr><td>Gradée</td><td>notée sur 10 par un organisme, puis scellée dans une coque</td></tr><tr><td>Brute</td><td>non gradée, <i>raw</i> en anglais</td></tr><tr><td>Lot</td><td>plusieurs cartes vendues ensemble</td></tr><tr><td>Réimpression</td><td>une ancienne carte imprimée de nouveau, souvent avec le même numéro</td></tr></table>
<h2>Retrouver les ventes de la bonne carte</h2>
<p>Une cote fausse vient presque toujours d’une vente d’une <b>autre carte</b>. Les vendeurs écrivent comme ils veulent : « TG20 », « tg20/195 », « 006 » ou « 6 ». Une fonction, <code>sameCard</code>, compare donc avec soin :</p><ul><li>le numéro doit être le même, sans tenir compte des zéros du début ;</li><li>si les deux ont un total, il doit être le même : « 6/165 » et « 6/108 » viennent de deux séries ;</li><li>le premier mot du nom doit correspondre.</li></ul><p>Deux tris s’ajoutent. Une réimpression n’est reconnue que si le titre le dit, par exemple « 30 ans ». Et seules les ventes de cartes <b>françaises</b> comptent, sauf si la carte n’a jamais existé en français.</p>
<h2>Écarter ce qui ne compte pas</h2>
<p>Un « lot de 10 cartes » à 40 euros ne dit rien du prix d’une seule carte. Des expressions régulières repèrent ces titres. En voici une version raccourcie :</p>
<pre>/\b(lots?|bundle|x\s?[2-9]|[2-9]\s?(cartes|cards))\b/i</pre>
<p>Les parenthèses regroupent les possibilités séparées par <code>|</code>, et <code>\s?</code> veut dire « peut-être un espace ». Elle trouve « lot », « lots », « x3 » ou « 5 cartes ». Une autre écarte les fausses cartes : <code>proxy</code>, <code>replica</code>, <code>custom</code>.</p>
<h2>Comparer ce qui est comparable</h2>
<p>La même carte existe en plusieurs versions et dans plusieurs états. Une version brillante, une carte abîmée et une carte normale n’ont pas le même prix. PokéBot range chaque vente dans un groupe, et calcule un prix par groupe. Les cartes <b>gradées</b>, notées par un organisme et scellées dans une coque, sont toujours à part.</p>
<h2>Retirer les frais</h2>
<p>Pour un vendeur particulier, eBay affiche un prix qui comprend des frais payés par l’acheteur. Vinted affiche le prix sans ces frais. On ne peut pas les comparer directement. PokéBot retrouve donc le prix du vendeur.</p><p>Calculer les frais à partir du prix est facile. Faire le chemin <b>inverse</b> l’est moins, car leur taux change par tranches. Le programme cherche donc en coupant l’intervalle en deux, 50 fois de suite :</p><pre>let lo = 0, hi = price;
for (let i = 0; i &lt; 50; i++) {
  const m = (lo + hi) / 2;
  (m + ebayBuyerFee(m) &lt; price) ? lo = m : hi = m;
}</pre><p>Un prix affiché de 26,70 euros redevient ainsi 25 euros. Un prix déjà rond est laissé tel quel : il vient sans doute d’un professionnel, sans ces frais.</p>
<h2>La valeur du milieu</h2>
<p>Voici la vraie fonction du projet :</p>
<pre>function median(prices) {
  if (!prices.length) return null;
  const s = [...prices].sort((x, y) =&gt; x - y), mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}</pre>
<ul><li>sans aucun prix, elle renvoie <code>null</code>, « rien » ;</li><li><code>[...prices]</code> copie la liste, pour ne pas modifier l’originale, puis <code>sort</code> la trie du plus petit au plus grand ;</li><li><code>mid</code> est la position du milieu ; <code>Math.floor</code> arrondit vers le bas ;</li>
<li><code>s.length % 2</code> est le reste de la division par 2 : il vaut 1 si le nombre de prix est impair. On prend alors le prix du milieu ; sinon, la moyenne des deux du milieu. L’écriture <code>question ? a : b</code> est un « si, sinon » sur une seule ligne.</li></ul>
<p>Avant ce calcul, les prix très éloignés des autres sont retirés, à partir de 5 ventes. Une carte vendue 300 euros par erreur ne change donc rien.</p>
<h2>Écarter un prix étrange</h2>
<p>La règle mesure l’écart habituel entre les ventes et la médiane :</p><pre>const med = median(prices);
const mad = median(prices.map(p =&gt; Math.abs(p - med)));
const tol = Math.max(3 * 1.4826 * mad, 0.35 * med);</pre><p><code>Math.abs</code> donne une distance, toujours positive. <code>tol</code> est l’écart accepté : environ trois fois l’écart habituel, et jamais moins de 35 % de la médiane. Le nombre 1,4826 est une constante des statistiques ; inutile de la retenir.</p><p><b>Exemple.</b> Pour 10, 11, 12, 12 et 30 euros, la médiane est 12 et l’écart habituel 1. L’écart accepté est d’environ 4,45 euros. Le 30 est retiré. Il reste quatre ventes, de médiane 11,50.</p><p>Une vente validée à la main n’est jamais retirée : l’humain garde le dernier mot.</p>
<h2>Choisir la bonne période</h2>
<p>Une carte qui vient de sortir change de prix chaque semaine. Une carte rare se vend deux fois par mois. Regarder toujours les 30 derniers jours ne conviendrait ni à l’une ni à l’autre.</p>
<p>PokéBot essaie donc 3 jours, puis 7, 14, 30 et 90. Il s’arrête à la première période qui contient assez de ventes : 8 pour la période de 3 jours, 5 pour les autres.</p>
<h2>Le résultat</h2>
<p>Le calcul ne renvoie pas seulement un prix. Il renvoie une fiche :</p>
<pre>{ days: 7, count: 4, removed: 1, median: 11.5, reliable: false }</pre>
<p>Sur 7 jours, il reste 4 ventes après en avoir retiré une. La médiane est de 11,50 euros, mais <code>reliable: false</code> prévient que la cote est peu fiable : il faut au moins 5 ventes retenues. Dire ce qu’on ne sait pas est aussi important que donner un chiffre.</p>
<h2>Dire à quel point on est sûr</h2>
<table><tr><th>Confiance</th><th>Condition</th></tr><tr><td>haute</td><td>au moins 10 ventes, des prix resserrés, une période de 30 jours au plus</td></tr><tr><td>moyenne</td><td>au moins 5 ventes, des prix assez proches</td></tr><tr><td>faible</td><td>tout le reste</td></tr></table><p>La page affiche aussi la <b>tendance</b> : de combien la médiane des 7 ou 30 derniers jours a changé par rapport aux 7 ou 30 précédents. Avec moins de deux ventes dans l’une des périodes, la case reste vide.</p>
<h2>Le verdict sur une annonce</h2>
<table><tr><th>Prix demandé, par rapport à la cote</th><th>Verdict</th></tr><tr><td>moins de 85 %</td><td>bonne affaire</td></tr><tr><td>de 85 à 115 %</td><td>prix juste</td></tr><tr><td>plus de 115 %</td><td>trop cher</td></tr><tr><td>moins de 5 ventes retenues</td><td>pas assez de ventes, donc aucun verdict</td></tr></table><p>Une annonce Vinted à moins de 25 % de la cote est signalée comme <b>suspecte</b>. C’est souvent une erreur, un lot ou une carte abîmée. Une carte gradée est comparée seulement aux cartes du même organisme et de la même note.</p>
<h2>Quand il n’y a pas de ventes</h2>
<p>PokéBot connaît des centaines de milliers d’annonces. Pour une carte sans vente, il prend la médiane des prix <b>demandés</b>, puis la réduit, car on vend en général moins cher que demandé. Ce coefficient est appris chaque nuit à partir des vraies ventes.</p><p>Le résultat s’appelle un prix <b>indicatif</b>. Il est affiché à part, jamais à la place de la cote : l’erreur habituelle est proche de 49 %, contre 25 à 31 % pour une cote faite avec au moins cinq ventes.</p><p>Il sert aussi de garde-fou. Si une cote faite sur une ou deux ventes est trois fois plus haute ou plus basse que les annonces, elle est marquée « à vérifier ».</p>
<h2>La courbe</h2>
<p>Pour dessiner l’évolution, PokéBot refait le calcul <b>tel qu’il aurait été chaque jour passé</b>, avec les seules ventes connues à ce moment-là. La courbe montre donc ce que le site aurait affiché, pas une histoire arrangée après coup. Elle est dessinée en SVG dans le navigateur, avec un point pour chaque vente.</p>
<h2>Vérifier une cote douteuse</h2>
<ol><li>Ouvre la liste des ventes retenues : cherche un lot, une autre version, une autre langue.</li><li>Écarte la mauvaise. Elle n’est pas supprimée, et la cote est recalculée aussitôt.</li><li>Regarde la période et le nombre de ventes.</li><li>Compare avec le prix indicatif.</li></ol>
<h2>Mesurer la qualité de la cote</h2>
<p>Chaque nuit, un bilan reprend chaque vente des 7 derniers jours. Il regarde la cote telle qu’elle était <b>la veille</b> de la vente, et mesure de combien elle se trompait : l’écart médian, et la part des ventes à moins de 25 % de la cote.</p><p>On compare à la cote de la veille, car celle du jour contient déjà la vente : elle serait jugée sur une réponse qu’elle connaît. Les résultats sont rangés par niveau de confiance, pour vérifier qu’une confiance « haute » se trompe vraiment moins qu’une « faible ». Seules les ventes utilisables, non gradées et en version normale comptent.</p>
<h2>Chercher en anglais</h2>
<p>Le catalogue, les images et certains prix sont mieux renseignés en anglais. Le serveur traduit donc les noms : une table des mots courants des noms de cartes, et un dictionnaire des noms de Pokémon chargé par le navigateur.</p><pre>const FR_TO_EN_WORDS = {
  'brillant': 'shining', 'obscur': 'dark', 'chromatique': 'shiny', …</pre><p>La traduction sert à <b>retrouver</b> la carte ailleurs, jamais à calculer la cote, qui reste fondée sur les ventes françaises.</p>`,
  ateliers: [{ id: 'periode', type: 'javascript', titre: 'Trouver la période', consigne: '<p><code>ventesDepuis</code> donne le nombre de ventes pour chaque durée. Complète la boucle pour renvoyer la <b>première</b> durée qui a <b>au moins 5 ventes</b>. (Version simplifiée, écrite pour le cours.)</p>',
    indice: 'Dans la boucle : <code>if (ventesDepuis[jours] &gt;= 5) { return jours; }</code>. <code>return</code> arrête aussi la boucle.',
    depart: 'function choisirPeriode(ventesDepuis) {\n  for (const jours of [3, 7, 14, 30, 90]) {\n    // À compléter\n  }\n  return 90;\n}\n\nconsole.log(choisirPeriode({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 }));', solution: 'function choisirPeriode(ventesDepuis) {\n  for (const jours of [3, 7, 14, 30, 90]) {\n    if (ventesDepuis[jours] >= 5) { return jours; }\n  }\n  return 90;\n}\n\nconsole.log(choisirPeriode({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 }));',
    attendu: { tests: [{ expression: 'choisirPeriode({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 })', vaut: 14, message: '14 jours est la première période avec au moins 5 ventes.' }, { expression: 'choisirPeriode({ 3: 5, 7: 8, 14: 9, 30: 9, 90: 9 })', vaut: 3, message: 'Avec 5 ventes en 3 jours, la réponse devrait être 3.' }, { expression: 'choisirPeriode({ 3: 0, 7: 0, 14: 0, 30: 1, 90: 2 })', vaut: 90, message: 'S’il n’y a jamais assez de ventes, on garde 90 jours.' }] } }],
  questions: [
    { id: 'mediane', q: 'Pourquoi PokéBot préfère-t-il la médiane à la moyenne ?', choix: ['Elle est plus rapide à taper', 'Un prix extrême ne la fausse presque pas', 'Elle est toujours plus basse'], bonne: 1, explication: 'Une erreur de prix ou une vente exceptionnelle ne déplace pas le milieu.' },
    { id: 'courte', q: 'Pourquoi commencer par une période courte ?', choix: ['Pour avoir le prix le plus récent', 'Pour avoir plus de ventes', 'Pour économiser la mémoire'], bonne: 0, explication: 'On l’allonge seulement s’il n’y a pas assez de ventes.' },
    { id: 'fiable', q: 'Que veut dire <code>reliable: false</code> ?', choix: ['Le calcul a planté', 'Il y a trop peu de ventes pour s’y fier', 'La carte est fausse'], bonne: 1, explication: 'Le prix est affiché, avec une mise en garde.' },
    { id: 'frais', q: 'Pourquoi PokéBot retire-t-il les frais des ventes eBay ?', choix: ['Pour faire baisser la cote', 'Pour comparer des prix de même nature', 'Parce que Vinted l’exige'], bonne: 1, explication: 'Vinted affiche le prix sans frais. Il faut la même base.' },
    { id: 'aberrant', q: 'Que se passe-t-il avec une vente très éloignée des autres ?', choix: ['Elle est retirée du calcul', 'Elle est doublée', 'Elle devient la cote'], bonne: 0, explication: 'La règle est la même pour toutes, sauf si tu l’as validée à la main.' },
    { id: 'indicatif', q: 'Un prix « indicatif » est moins sûr qu’une cote.', vf: true, explication: 'Il vient des prix demandés, pas de vraies ventes.' },
    { id: 'bilan-veille', q: 'Pourquoi juger la cote de la veille d’une vente ?', choix: ['Celle du jour contient déjà la vente', 'Elle est plus basse', 'Par habitude'], bonne: 0, explication: 'Sinon elle connaîtrait la réponse.' },
    { id: 'bilan-niveaux', q: 'Pourquoi ranger le bilan par niveau de confiance ?', choix: ['Pour l’afficher en couleurs', 'Pour vérifier qu’une confiance haute se trompe moins', 'Pour aller plus vite'], bonne: 1, explication: 'Le niveau de confiance doit dire vrai.' },
    { id: 'traduire', q: 'À quoi sert la traduction des noms ?', choix: ['À calculer la cote', 'À vendre à l’étranger', 'À retrouver la carte dans des sources en anglais'], bonne: 2, explication: 'La cote, elle, reste française.' }
  ]
});
