COURS.registre.projet({
  id: 'site-notation', titre: 'Site de notation de jeux vidéo',
  resume: 'Un site où chaque jeu est noté question par question, avec ses lecteurs, ses testeurs et ses articles.',
  html: String.raw`
<p>« Ce jeu vaut 8 sur 10 » : pourquoi 8 ? Ce site répond en notant chaque jeu avec une <b>grille</b>, toujours la même. Le gameplay, le son, l’histoire et cinq autres catégories donnent une note sur 100, qu’on peut expliquer.</p>
<p>Autour de ces tests, le site permet de :</p>
<ul><li>classer et comparer les jeux, aussi selon tes propres préférences ;</li><li>tenir ses listes : à faire, en cours, finis ;</li><li>commenter, voter et donner sa note ;</li><li>lire des articles, en français ou en anglais.</li></ul>
<p>C’est un projet personnel, construit avec Next.js, React, TypeScript et une base SQLite. Il montre ce qu’il faut pour faire vivre un site <b>avec d’autres personnes</b> : des comptes, des textes venus d’inconnus, des e-mails, de la modération et des sauvegardes.</p>
<p>Les chapitres peuvent se lire dans l’ordre, mais tu peux aussi aller directement à celui qui t’intéresse. Si une notion te manque, un lien y mène.</p>
<div class="note"><p>Ce cours décrit le projet en décembre 2026. Les adresses sont inventées. Quelques courts extraits viennent du vrai code ; ceux qui touchent à la sécurité sont réécrits, et les réglages précis ne sont pas donnés.</p></div>`,
  chapitres: ['vue-ensemble', 'note', 'base', 'pages', 'decouvrir', 'apparence', 'langues', 'etre-trouve', 'services', 'images', 'articles', 'comptes', 'acces', 'listes', 'communaute', 'prevenir', 'assistant', 'tests', 'mise-en-ligne', 'sauvegardes', 'methode'],
  competences: [
    { texte: 'Expliquer comment une grille devient une note juste.', notions: ['liste', 'fonction', 'typescript'] },
    { texte: 'Choisir ce qui tourne sur le serveur et ce qui tourne dans le navigateur.', notions: ['framework-web', 'react'] },
    { texte: 'Relier des tables et empêcher des données impossibles.', notions: ['relier-tables', 'evolution-base'] },
    { texte: 'Proposer un site en plusieurs langues, facile à trouver et utilisable par tous.', notions: ['plusieurs-langues', 'seo', 'accessibilite'] },
    { texte: 'Accueillir des textes et des fichiers sans faire confiance à ce qui arrive.', notions: ['validation', 'recevoir-fichiers', 'injection'] },
    { texte: 'Faire vivre une communauté en respectant la vie privée.', notions: ['moderation', 'donnees-personnelles', 'notifications-accord'] },
    { texte: 'Mettre un site à jour sans le couper, et savoir revenir.', notions: ['deploiement', 'louer-serveur', 'tester'] },
    { texte: 'Être prévenu d’une panne et pouvoir tout reconstruire.', notions: ['surveillance', 'sauvegarde'] }
  ]
});
