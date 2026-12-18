COURS.registre.projet({
  id: 'pokebot', titre: 'PokéBot',
  resume: 'A site that estimates the price of Pokémon cards in France and alerts you when a good deal shows up.',
  html: String.raw`
<p>Pokémon card prices change often. To know what a card is worth, you have to look at what it recently sold for. Doing that by hand for hundreds of cards would take forever.</p>
<p>PokéBot takes care of it. It:</p>
<ul><li>collects listings and sales from eBay and Vinted;</li><li>calculates an estimated price, called the <b>market value</b>;</li>
<li>sends an alert on <a href="#/glossaire/discord">Discord</a> when a listing looks interesting;</li><li>helps manage a collection, an inventory and sales.</li></ul>
<p>It’s a personal project. It runs on a computer at home: a small Raspberry Pi for its first two months, then a laptop. So it had to be frugal.</p>
<p>The chapters can be read in order, but you can also jump straight to the one you’re interested in. If a concept is missing for you, there’s a link to it.</p>
<div class="note"><p>This course describes PokéBot as it was in mid-December 2026. The addresses and the data in the examples are made up.</p></div>`,
  chapitres: ['vue-ensemble', 'base', 'cote', 'interface', 'serveur', 'ebay', 'vinted', 'taches', 'discord', 'images', 'securite', 'mise-a-jour', 'machine', 'acces', 'sauvegardes', 'migration', 'pannes', 'bilan'],
  competences: [
    { texte: 'Explain the path of a piece of information, from the listing to the alert.', notions: ['client-serveur', 'api'] },
    { texte: 'Tell apart what runs in the browser from what runs on the server.', notions: ['langages-web', 'client-serveur'] },
    { texte: 'Read a small decision rule written in JavaScript.', notions: ['variable', 'condition', 'fonction'] },
    { texte: 'Query a database and understand how it stays fast.', notions: ['sql-lire', 'sql-trier', 'index-base'] },
    { texte: 'Explain how sales become a reliable price.', notions: ['mediane', 'liste', 'boucle'] },
    { texte: 'Describe how a site protects an account and data.', notions: ['authentification', 'hachage', 'session-cookie', 'injection'] },
    { texte: 'Describe the path of a change, from the branch to the live site.', notions: ['branche', 'github', 'deploiement'] },
    { texte: 'Restore a backup and troubleshoot a site methodically.', notions: ['sauvegarde', 'service', 'depannage'] },
    { texte: 'Change a database over time and keep it healthy.', notions: ['evolution-base', 'ecritures-simultanees'] },
    { texte: 'Judge whether a number is reliable, and say so.', notions: ['dispersion', 'mediane'] },
    { texte: 'Collect data respectfully, at the right pace.', notions: ['scraping', 'file-attente', 'api'] },
    { texte: 'Keep a site fast during long work.', notions: ['asynchrone', 'fils-travail', 'cache'] },
    { texte: 'Keep an eye on a program and stop it without damaging anything.', notions: ['surveillance', 'arret-propre', 'memoire-pleine'] }
  ]
});
