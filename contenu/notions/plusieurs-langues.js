COURS.registre.notion({
  id: 'plusieurs-langues', titre: 'Un site en plusieurs langues', synonymes: ['internationalisation', 'i18n', 'traduction', 'multilingue', 'hreflang'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '8 min', avant: ['objet', 'adresse-web', 'dates-fuseaux'],
  resume: 'Tu sauras proposer plusieurs langues sans écrire le site deux fois.',
  html: String.raw`
<p>Recopier un site pour le traduire oblige à tout corriger deux fois. On sépare donc les <b>textes</b> du reste. Cette préparation s’appelle l’<b>internationalisation</b>, ou <b>i18n</b> : un i, 18 lettres, un n.</p>
<h2>Ranger les textes par langue</h2>
<pre>const textes = {
  bonjour: { fr: "Bonjour", en: "Hello" }
};
const t = (cle, langue) =&gt; textes[cle][langue] ?? textes[cle].fr;</pre>
<p>Le signe <code>??</code> donne une valeur de secours quand il n’y a rien à gauche. Ici, s’il manque une traduction, le français s’affiche.</p>
<div class="analogie"><p>Un menu de restaurant en deux colonnes : les plats sont les mêmes, seuls les mots changent.</p></div>
<h2>Une adresse par langue</h2>
<p>Avec <code>/contact</code> et <code>/en/contact</code>, chaque langue a sa page. On peut partager la bonne, et les moteurs de recherche trouvent les deux. Les balises <code>hreflang</code> leur disent qu’il s’agit de la même page dans deux langues.</p>
<h2>Les nombres et les dates aussi</h2>
<pre>(1234.5).toLocaleString("fr-FR")   // 1 234,5
(1234.5).toLocaleString("en-US")   // 1,234.5</pre>
<p>Une date comme 03/04 désigne le 3 avril en France, et le 4 mars aux États-Unis. Laisse JavaScript la mettre en forme, avec <code>toLocaleDateString</code>.</p>`,
  ateliers: [
    { id: 'secours', type: 'javascript', titre: 'Une traduction de secours', consigne: '<p>Complète <code>traduire</code> : elle renvoie le texte dans la langue demandée, ou le texte <b>français</b> s’il n’y a pas de traduction.</p>', indice: '<code>return textes[cle][langue] ?? textes[cle].fr;</code>', depart: 'const textes = {\n  accueil: { fr: "Accueil", en: "Home" },\n  panier: { fr: "Panier" }\n};\n\nfunction traduire(cle, langue) {\n  return textes[cle][langue];\n}\n\nconsole.log(traduire("accueil", "en"), traduire("panier", "en"));', solution: 'const textes = {\n  accueil: { fr: "Accueil", en: "Home" },\n  panier: { fr: "Panier" }\n};\n\nfunction traduire(cle, langue) {\n  return textes[cle][langue] ?? textes[cle].fr;\n}\n\nconsole.log(traduire("accueil", "en"), traduire("panier", "en"));', attendu: { tests: [{ expression: 'traduire("accueil", "en")', vaut: 'Home', message: 'En anglais, « Accueil » se dit « Home ».' }, { expression: 'traduire("panier", "en")', vaut: 'Panier', message: 'Sans traduction, le texte français doit s’afficher.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Coller des morceaux de phrase.</b> L’ordre des mots change d’une langue à l’autre. Traduis la phrase entière, avec un trou pour la valeur.</li>
<li><b>Traduire seulement les mots.</b> Un exemple, une monnaie ou un jeu de mots doit parfois changer.</li></ul>`,
  questions: [
    { id: 'sigle', q: 'Que veut dire i18n ?', choix: ['Internationalisation', 'Identifiant numéro 18', 'Intelligence artificielle'], bonne: 0, explication: 'Un i, 18 lettres, puis un n.' },
    { id: 'morceaux', q: 'Pourquoi éviter de coller « Il y a », un nombre et « messages » traduits séparément ?', choix: ['C’est plus lent', 'L’ordre des mots change selon la langue', 'C’est interdit'], bonne: 1, explication: 'On traduit des phrases entières.' },
    { id: 'adresse', q: 'Pourquoi donner une adresse à chaque langue ?', choix: ['Pour partager et retrouver la bonne version', 'Pour cacher le site', 'Pour payer deux domaines'], bonne: 0, explication: 'Les moteurs de recherche peuvent alors montrer la bonne.' }
  ],
  retenir: ['Les textes sont rangés à part, par langue.', 'Chaque langue a sa propre adresse.', 'Les nombres et les dates se mettent en forme selon la langue.']
});
