COURS.registre.projet({
  id: 'site-notation', titre: 'Video game rating site',
  resume: 'A site where each game is rated question by question, with its readers, reviewers and articles.',
  html: String.raw`
<p>“This game deserves an 8 out of 10”: why 8? This site answers by rating each game with a <b>grid</b>, always the same one. Gameplay, sound, story and five other categories give a rating out of 100 that can be explained.</p>
<p>Around these reviews, the site lets you:</p>
<ul><li>rank and compare games, also according to your own preferences;</li><li>keep lists: to play, playing, finished;</li><li>comment, vote and give your own rating;</li><li>read articles, in French or in English.</li></ul>
<p>It’s a personal project, built with Next.js, React, TypeScript and a SQLite database. It shows what it takes to run a site <b>with other people</b>: accounts, texts from strangers, emails, moderation and backups.</p>
<p>The chapters can be read in order, but you can also jump straight to the one you’re interested in. If a concept is missing for you, there’s a link to it.</p>
<div class="note"><p>This course describes the project in December 2026. The addresses are made up. A few short excerpts come from the real code; those related to security are rewritten, and the precise settings are not given.</p></div>`,
  chapitres: ['vue-ensemble', 'note', 'base', 'pages', 'decouvrir', 'apparence', 'langues', 'etre-trouve', 'services', 'images', 'articles', 'comptes', 'acces', 'listes', 'communaute', 'prevenir', 'assistant', 'tests', 'mise-en-ligne', 'sauvegardes', 'methode'],
  competences: [
    { texte: 'Explain how a grid becomes a fair rating.', notions: ['liste', 'fonction', 'typescript'] },
    { texte: 'Choose what runs on the server and what runs in the browser.', notions: ['framework-web', 'react'] },
    { texte: 'Link tables and prevent impossible data.', notions: ['relier-tables', 'evolution-base'] },
    { texte: 'Offer a site in several languages, easy to find and usable by everyone.', notions: ['plusieurs-langues', 'seo', 'accessibilite'] },
    { texte: 'Welcome texts and files without trusting what comes in.', notions: ['validation', 'recevoir-fichiers', 'injection'] },
    { texte: 'Run a community while respecting privacy.', notions: ['moderation', 'donnees-personnelles', 'notifications-accord'] },
    { texte: 'Update a site without taking it down, and know how to go back.', notions: ['deploiement', 'louer-serveur', 'tester'] },
    { texte: 'Hear about an outage and be able to rebuild everything.', notions: ['surveillance', 'sauvegarde'] }
  ]
});
