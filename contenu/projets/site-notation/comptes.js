COURS.registre.chapitre({
  id: 'comptes', projet: 'site-notation', titre: 'Les comptes',
  resume: 'Tu sauras ce qui se passe entre l’inscription et la déconnexion.',
  notions: ['hachage', 'session-cookie', 'jeton-signe', 'envoi-emails', 'file-attente', 'donnees-personnelles'],
  exemples: {
    'hachage': { section: 'garder-une-empreinte', texte: 'une méthode lente, et un sel par compte.' },
    'session-cookie': { section: 'un-cookie-qui-ne-dit-rien', texte: 'une déconnexion qui rend le cookie inutile.' },
    'jeton-signe': { section: 'un-cookie-qui-ne-dit-rien', texte: 'un cookie signé, avec une date de fin.' },
    'envoi-emails': { section: 'confirmer-son-adresse', texte: 'un lien valable un temps, gardé sous forme d’empreinte.' },
    'file-attente': { section: 'trop-de-connexions-d-un-coup', texte: 'des calculs lourds faits un par un.' },
    'donnees-personnelles': { section: 'la-page-mon-compte', texte: 'le droit de corriger et d’effacer ses données, en vrai.' }
  },
  html: String.raw`
<div class="note"><p>Ce chapitre explique les principes. Les extraits sont réécrits pour le cours, et les réglages exacts ne sont pas donnés.</p></div>
<h2>Garder une empreinte</h2>
<p>Le mot de passe n’est jamais enregistré. Le site garde une empreinte calculée avec <b>scrypt</b>, une méthode volontairement lente et gourmande en mémoire. Chaque compte a son propre sel.</p>
<p>Quand l’identifiant n’existe pas, le site fait quand même un calcul, pour rien. Pourquoi ? Sinon, la réponse arriverait plus vite, et trahirait l’absence du compte.</p>
<h2>Un cookie qui ne dit rien</h2>
<p>Le cookie contient un jeton <b>signé</b>, avec une date de fin et une valeur tirée au hasard qui désigne la session. Ni le nom, ni le mot de passe, ni le rôle n’y sont. Le serveur cherche ensuite la session dans sa base :</p>
<pre>const jeton = verifierSignature(cookie);      // modifié ? expiré ?
const session = jeton &amp;&amp; chercherSession(jeton); // toujours ouverte ?
if (!session) return null;                    // sinon : pas connecté</pre>
<p>Les deux vérifications sont utiles. La signature écarte un faux sans lire la base. La base permet de <b>fermer</b> une session : après une déconnexion, même une copie du cookie ne sert plus à rien.</p>
<p>Changer son mot de passe ferme les autres sessions. Si quelqu’un était entré, il est mis dehors.</p>
<h2>Confirmer son adresse</h2>
<p>Un nouveau compte doit cliquer sur un lien reçu par e-mail. Il marche un temps limité. Le lien de mot de passe oublié dure encore moins longtemps, et ne sert qu’une fois.</p>
<p>Dans la base, il n’y a que l’empreinte de ces liens. Sur l’ordinateur du développeur, les messages s’affichent dans le terminal au lieu de partir : impossible d’écrire à quelqu’un par erreur.</p>
<h2>Trop de connexions d’un coup</h2>
<p>Une méthode lente protège, mais elle a un coût. Une rafale de connexions pouvait remplir la mémoire du serveur. Le site fait donc ces calculs <b>un par un</b>, dans une file. Chacun attend une fraction de seconde, et le serveur tient bon.</p>
<pre>let file = Promise.resolve();
function unParUn(tache) {
  const tour = file.then(tache, tache);  // après la précédente, même ratée
  file = tour.catch(() =&gt; {});           // une erreur ne bloque pas la suite
  return tour;
}</pre>
<h2>La page « Mon compte »</h2>
<p>Elle regroupe l’adresse e-mail, le mot de passe, les réglages, la déconnexion et la suppression du compte. Elle n’est pas indexée par les moteurs.</p><ul><li><b>Changer d’adresse</b> se fait en deux temps : la nouvelle adresse reçoit un lien de confirmation et ne remplace l’ancienne qu’après le clic. L’ancienne adresse est prévenue.</li><li><b>Changer de mot de passe</b> redemande l’ancien.</li><li><b>Supprimer le compte</b> demande une confirmation explicite, et la page dit ce qui part : listes, notes, votes, réactions, commentaires et notifications, effacés tout de suite. Les sauvegardes du site, elles, sont effacées au bout de 30 jours.</li></ul><p>Les règles (qui a le droit de faire quoi) sont des fonctions séparées, testées sans serveur.</p>`,
  ateliers: [],
  questions: [
    { id: 'cookie', q: 'Que contient le cookie de connexion ?', choix: ['Le mot de passe', 'Un jeton signé, avec une date de fin', 'La liste des jeux'], bonne: 1, explication: 'Tout le reste est gardé sur le serveur.' },
    { id: 'factice', q: 'Pourquoi faire un calcul pour un compte qui n’existe pas ?', choix: ['Pour que la réponse prenne le même temps', 'Pour créer le compte', 'Par erreur'], bonne: 0, explication: 'Une réponse plus rapide révélerait que le compte est inconnu.' },
    { id: 'memoire', q: 'Les calculs lents sont faits un par un pour protéger la mémoire.', vf: true, explication: 'Une rafale de connexions pourrait sinon saturer le serveur.' },
    { id: 'compte-deux-temps', q: 'Pourquoi la nouvelle adresse doit-elle être confirmée ?', choix: ['Pour vérifier que la personne la possède', 'Pour ralentir les pirates', 'Par politesse'], bonne: 0, explication: 'Une faute de frappe ne fait pas perdre le compte.' },
    { id: 'compte-ancienne', q: 'Pourquoi prévenir l’ancienne adresse ?', choix: ['Pour la supprimer', 'Si ce n’est pas la personne qui a fait le changement, elle est alertée', 'Pour envoyer la lettre'], bonne: 1, explication: 'Une session volée se repère ainsi.' },
    { id: 'compte-sauvegardes', q: 'Les données supprimées restent-elles quelque part ?', choix: ['Non, nulle part', 'Oui, pour toujours', 'Dans les sauvegardes, effacées au bout de 30 jours'], bonne: 2, explication: 'Comme l’annonce la page.' }
  ]
});
