COURS.registre.chapitre({
  id: 'bilan', projet: 'pokebot', titre: 'Bilan : relier toutes les pièces',
  resume: 'Tu sauras raconter le fonctionnement complet de PokéBot avec tes propres mots.',
  notions: ['client-serveur', 'api', 'mediane', 'depannage'],
  exemples: {
    'client-serveur': { section: 'la-carte-complete', texte: 'toutes les pièces du projet sur un seul schéma.' },
    api: { section: 'l-histoire-d-une-carte', texte: 'le trajet complet, de la demande à eBay jusqu’à l’alerte.' },
    mediane: { section: 'l-histoire-d-une-carte', texte: 'le moment où les ventes deviennent un prix.' },
    depannage: { section: 'es-tu-pret', texte: 'des situations à résoudre sans regarder le cours.' }
  },
  html: String.raw`
<h2>La carte complète</h2>
<pre>eBay, Vinted, TCGdex
      │ tâches de fond
      ▼
 base de données ──► calcul de la cote
      │                    │
      ▼                    ▼
  routes protégées ──► site (navigateur)
      │
      └──► alertes Discord

Machine : service, sauvegardes
Accès : tunnel et nom de domaine
Changements : Git, relecture, mise à jour</pre>
<h2>L’histoire d’une carte</h2>
<p>Essaie de la raconter à voix haute avant de lire la suite.</p>
<ol><li>Une tâche de fond demande à l’API d’eBay les annonces d’une série.</li><li>Elles sont rangées dans la base, avec le statut « active ».</li><li>Plus tard, une annonce a disparu. Elle est relue : elle est vendue.</li><li>Des contrôles vérifient la langue, le numéro et la photo. La vente est acceptée.</li><li>Les ventes de la bonne période donnent une médiane : c’est la cote.</li><li>Une annonce Vinted arrive, 30 % moins chère. Le bot prévient sur Discord.</li><li>Tu ouvres le site. Le serveur vérifie ta session, lit la base et répond en JSON. La page s’affiche.</li></ol>
<h2>Les idées à emporter ailleurs</h2>
<ul><li><b>Séparer</b> le code, les données et les réglages.</li><li><b>Avancer par petites étapes</b>, et laisser une trace.</li><li><b>Dire « je ne sais pas »</b> quand les données manquent.</li><li><b>Additionner les protections</b> au lieu d’en chercher une parfaite.</li><li><b>Mesurer</b> avant de corriger.</li><li><b>Prévoir le retour en arrière</b> avant de commencer.</li></ul>
<p>Ces idées ne parlent pas de Pokémon. Elles te serviront dans n’importe quel projet.</p>
<h2>Es-tu prêt ?</h2>
<p>Réponds aux questions ci-dessous sans relire les chapitres. Si l’une te résiste, sa correction te dit où revenir.</p>`,
  ateliers: [],
  questions: [
    { id: 'fuite', q: 'Tu vois un jeton secret dans un commit publié il y a une heure. Que fais-tu en premier ?', choix: ['Je supprime la ligne et je l’oublie', 'Je remplace le jeton chez le service', 'Je rends le site plus rapide'], bonne: 1, explication: 'Il a pu être copié. Revois <a href="#/notion/reglages-secrets">Réglages et secrets</a>.' },
    { id: 'cote', q: 'Une carte n’a que deux ventes : 10 et 300 euros. Que doit dire le site ?', choix: ['Elle vaut 155 euros, c’est sûr', 'La cote est peu fiable, il manque des ventes', 'Elle ne vaut rien'], bonne: 1, explication: 'Deux ventes ne suffisent pas. Revois <a href="#/projet/pokebot/cote">Le calcul de la cote</a>.' },
    { id: 'panne', q: 'Le site marche sur sa machine, mais affiche 530 depuis ton téléphone. Où chercher ?', choix: ['Dans la base de données', 'Dans le tunnel', 'Dans le calcul de la cote'], bonne: 1, explication: 'Le site va bien, c’est le chemin qui est coupé. Revois <a href="#/projet/pokebot/acces">Être visible depuis Internet</a>.' },
    { id: 'fige', q: 'Tout le site se fige une seconde à chaque comparaison de photos. Quelle est la bonne solution ?', choix: ['Ajouter <code>await</code>', 'Faire le calcul dans un worker', 'Redémarrer chaque heure'], bonne: 1, explication: 'C’est un vrai calcul, pas une attente. Revois <a href="#/projet/pokebot/images">Comparer deux photos</a>.' },
    { id: 'maj', q: 'Avant une mise à jour du site, que faut-il toujours avoir ?', choix: ['Un nouveau nom de domaine', 'Une sauvegarde et un moyen de revenir en arrière', 'Deux machines allumées'], bonne: 1, explication: 'Revois <a href="#/projet/pokebot/mise-a-jour">De l’idée au site en ligne</a>.' },
    { id: 'titre', q: 'Un titre d’annonce contient une balise <code>&lt;script&gt;</code>. Que doit faire la page ?', choix: ['L’afficher comme du texte', 'L’exécuter', 'Se fermer'], bonne: 0, explication: 'Ce qui vient d’un inconnu est un texte, jamais un ordre. Revois <a href="#/notion/injection">Les injections</a>.' }
  ]
});
