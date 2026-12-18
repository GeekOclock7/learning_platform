COURS.registre.projet({
  id: 'pokebot', titre: 'PokéBot',
  resume: 'Un site qui estime le prix des cartes Pokémon en France et prévient quand une bonne affaire apparaît.',
  html: String.raw`
<p>Les prix des cartes Pokémon changent souvent. Pour savoir combien vaut une carte, il faut regarder à combien elle s’est vendue récemment. Le faire à la main pour des centaines de cartes serait très long.</p>
<p>PokéBot s’en charge. Il :</p>
<ul><li>rassemble des annonces et des ventes venues d’eBay et de Vinted ;</li><li>calcule un prix estimé, appelé la <b>cote</b> ;</li>
<li>envoie une alerte sur <a href="#/glossaire/discord">Discord</a> quand une annonce paraît intéressante ;</li><li>aide à gérer une collection, un stock et des ventes.</li></ul>
<p>C’est un projet personnel. Il tourne sur un ordinateur à la maison : un petit Raspberry Pi pendant ses deux premiers mois, puis un PC portable. Il a donc fallu rester économe.</p>
<p>Les chapitres se lisent dans l’ordre, mais tu peux aussi aller droit à celui qui t’intéresse. Si une notion te manque, un lien y mène.</p>
<div class="note"><p>Ce cours décrit PokéBot tel qu’il était à la mi-décembre 2026. Les adresses et les données des exemples sont inventées.</p></div>`,
  chapitres: ['vue-ensemble', 'base', 'cote', 'interface', 'serveur', 'ebay', 'vinted', 'taches', 'discord', 'images', 'securite', 'mise-a-jour', 'machine', 'acces', 'sauvegardes', 'migration', 'pannes', 'bilan'],
  competences: [
    { texte: 'Expliquer le trajet d’une information, de l’annonce jusqu’à l’alerte.', notions: ['client-serveur', 'api'] },
    { texte: 'Distinguer ce qui tourne dans le navigateur de ce qui tourne sur le serveur.', notions: ['langages-web', 'client-serveur'] },
    { texte: 'Lire une petite règle de décision écrite en JavaScript.', notions: ['variable', 'condition', 'fonction'] },
    { texte: 'Interroger une base de données et comprendre comment elle reste rapide.', notions: ['sql-lire', 'sql-trier', 'index-base'] },
    { texte: 'Expliquer comment des ventes deviennent un prix fiable.', notions: ['mediane', 'liste', 'boucle'] },
    { texte: 'Dire comment un site protège un compte et des données.', notions: ['authentification', 'hachage', 'session-cookie', 'injection'] },
    { texte: 'Décrire le chemin d’une modification, de la branche au site en ligne.', notions: ['branche', 'github', 'deploiement'] },
    { texte: 'Restaurer une sauvegarde et dépanner un site avec méthode.', notions: ['sauvegarde', 'service', 'depannage'] },
    { texte: 'Faire évoluer une base et la garder saine.', notions: ['evolution-base', 'ecritures-simultanees'] },
    { texte: 'Juger si un chiffre est fiable, et le dire.', notions: ['dispersion', 'mediane'] },
    { texte: 'Récolter des données avec respect, au bon rythme.', notions: ['scraping', 'file-attente', 'api'] },
    { texte: 'Garder un site rapide pendant un long travail.', notions: ['asynchrone', 'fils-travail', 'cache'] },
    { texte: 'Surveiller un programme et l’arrêter sans rien abîmer.', notions: ['surveillance', 'arret-propre', 'memoire-pleine'] }
  ]
});
