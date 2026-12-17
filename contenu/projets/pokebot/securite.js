COURS.registre.chapitre({
  id: 'securite', projet: 'pokebot', titre: 'Comptes et sécurité',
  resume: 'Tu sauras quelles protections s’additionnent pour garder un site personnel privé.',
  notions: ['authentification', 'hachage', 'session-cookie', 'injection', 'limiter-essais', 'entetes-securite', 'demandes-piegees'],
  exemples: {
    authentification: { section: 'deux-gardiens', texte: 'les deux vrais contrôles placés devant les routes.' },
    hachage: { section: 'le-mot-de-passe-n-est-nulle-part', texte: 'la base ne contient qu’une empreinte, calculée avec bcrypt.' },
    'session-cookie': { section: 'rester-connecte', texte: 'les réglages du cookie, expliqués un par un.' },
    injection: { section: 'se-mefier-des-titres-d-annonces', texte: 'des titres écrits par des inconnus, affichés sans danger.' },
    'limiter-essais': { section: 'ralentir-les-curieux', texte: 'des messages et des limites qui n’aident pas un attaquant.' },
    'entetes-securite': { section: 'des-consignes-pour-le-navigateur', texte: 'les vrais en-têtes envoyés par PokéBot.' },
    'demandes-piegees': { section: 'rester-connecte', texte: 'un cookie qui ne suit pas les demandes d’un autre site.' }
  },
  html: String.raw`
<p>PokéBot est visible depuis Internet, mais ses données sont privées. Aucune protection n’est parfaite : le projet en <b>additionne plusieurs</b>. Si l’une cède, une autre reste.</p>
<h2>Le mot de passe n’est nulle part</h2>
<p>La table des comptes a une colonne <code>password_hash</code>. Elle contient une empreinte, calculée avec <code>bcrypt</code> :</p>
<pre>const hash = await bcrypt.hash(motDePasse, 10);</pre>
<p>Le nombre <code>10</code> règle la lenteur voulue du calcul. À la connexion, <code>bcrypt.compare</code> vérifie ce que tu as tapé, sans jamais retrouver le mot de passe.</p>
<h2>Le premier compte</h2>
<p>Au tout premier démarrage, s’il n’existe aucun administrateur, PokéBot en crée un avec le nom et le mot de passe lus dans <code>.env</code>. Ensuite, seule la base compte : modifier <code>.env</code> ne change pas le mot de passe déjà enregistré.</p>
<h2>Rester connecté</h2>
<pre>cookie: { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'lax', secure: 'auto' }</pre>
<ul><li><code>maxAge</code> : 30 jours, écrits en millisecondes ;</li><li><code>httpOnly</code> : aucun script de la page ne peut lire le cookie ;</li><li><code>sameSite</code> : il n’accompagne pas la plupart des demandes venues d’un autre site ;</li><li><code>secure</code> : en HTTPS, il ne voyage que chiffré.</li></ul>
<p>À chaque connexion, le numéro de session est changé. Un ancien numéro, connu de quelqu’un d’autre, ne sert donc à rien.</p>
<h2>Une session qui ménage le disque</h2>
<p>Relire la session sur le disque à chaque clic était lent. Le serveur garde donc les sessions récentes quelques minutes en mémoire, et n’écrit leur nouvelle date de fin qu’une fois par heure. Pour toi, rien ne change : la connexion dure toujours 30 jours.</p>
<h2>Deux gardiens</h2>
<pre>function requireAdmin(req, res, next) {
  if (!req.session?.userId || req.session.role !== 'admin')
    return res.status(403).json({ error: 'Accès refusé' });
  next();
}</pre>
<p>« Si la personne n’est pas connectée, <i>ou</i> n’est pas administrateur, refuser. Sinon, laisser passer. » <code>next()</code> donne la main à l’étape suivante. Un deuxième gardien, <code>requireAuth</code>, demande seulement d’être connecté.</p>
<p>Tu remarques que <code>requireAdmin</code> répond <code>403</code> même à une personne non connectée, alors que <code>401</code> serait plus précis. La demande est bien refusée : c’est un petit raccourci du projet, pas une faille.</p>
<p>Le rôle est lu dans la session, sur le serveur, jamais dans ce qu’envoie le navigateur.</p>
<h2>Se méfier des titres d’annonces</h2>
<p>Un vendeur inconnu peut écrire n’importe quoi dans un titre. Deux protections se complètent :</p>
<ul><li>les signes spéciaux sont remplacés avant l’affichage ;</li><li>une consigne envoyée au navigateur, la <b>CSP</b>, liste d’où les scripts ont le droit de venir. Un script ajouté depuis un autre site serait refusé.</li></ul>
<p>Pour la base, toutes les valeurs passent par des <code>?</code> :</p>
<pre>await dbRun('DELETE FROM analyses WHERE id=?', [parseInt(req.params.id)]);</pre>
<h2>Des consignes pour le navigateur</h2>
<p>Chaque réponse porte plusieurs en-têtes de sécurité :</p><pre>res.setHeader('X-Frame-Options', 'DENY');
res.setHeader('X-Content-Type-Options', 'nosniff');
res.setHeader('Referrer-Policy', 'same-origin');</pre><ul><li>aucun autre site ne peut afficher PokéBot dans un cadre ;</li><li>le navigateur ne devine pas le type d’un fichier ;</li><li>eBay ou Vinted ne savent pas quelle page tu quittes.</li></ul><p>La CSP complète l’ensemble. Elle autorise par exemple les appels vers le site lui-même et vers le catalogue TCGdex, et aucun autre : <code>connect-src 'self' https://api.tcgdex.net</code>.</p>
<h2>Ralentir les curieux</h2>
<ul><li>Le nombre d’essais de connexion est limité, par adresse et par compte.</li><li>Le message est toujours « Identifiants incorrects », que le compte existe ou non.</li><li>Le serveur met le même temps à répondre dans les deux cas. Sinon, une réponse plus rapide trahirait l’absence du compte.</li><li>Les détails d’une erreur vont dans le journal, pas à l’écran du visiteur.</li></ul>
<h2>Une erreur qui ne raconte rien</h2>
<p>Un message comme « table users introuvable » aide le développeur… et l’attaquant. Une fonction, <code>publicError</code>, trie donc les erreurs. Le visiteur lit « Erreur interne ». Le détail va dans le journal.</p><p>Autre règle : le mot de passe ou le nom tapé lors d’un échec n’est jamais écrit dans le journal. On se trompe parfois de case, et un mot de passe s’y retrouverait.</p>
<h2>Fermer ce qui ne sert pas</h2>
<p>Le site a un seul utilisateur : les inscriptions sont donc fermées. La fonction la plus sûre est celle qu’on n’ouvre pas.</p>
<h2>Où sont les secrets ?</h2>
<table><tr><th>Secret</th><th>Sa place</th></tr><tr><td>secret des sessions, jeton du bot, clés d’eBay</td><td>le fichier <code>.env</code> de la machine</td></tr><tr><td>session eBay</td><td>un fichier à part, ignoré par Git</td></tr><tr><td>empreintes des mots de passe</td><td>la base, ignorée par Git</td></tr><tr><td>jeton du tunnel</td><td>la configuration du tunnel</td></tr></table><p>Si un secret est publié, même une minute, il faut le <b>changer</b> auprès du service. L’effacer ne suffit pas : quelqu’un a pu le copier.</p>`,
  ateliers: [{ id: 'message', type: 'javascript', titre: 'Un message qui ne révèle rien', consigne: '<p>Cette fonction en dit trop. Modifie-la pour qu’elle renvoie <code>"Identifiants incorrects"</code> dans <b>tous</b> les cas d’échec, et <code>"Bienvenue"</code> si tout est bon.</p>', indice: 'Il suffit de remplacer les deux messages d’erreur par le même texte.',
    depart: 'const comptes = { "lea": "empreinte-ok" };\n\nfunction connecter(nom, empreinte) {\n  if (!comptes[nom]) { return "Ce compte n\'existe pas"; }\n  if (comptes[nom] !== empreinte) { return "Mot de passe incorrect"; }\n  return "Bienvenue";\n}\n\nconsole.log(connecter("inconnu", "x"));\nconsole.log(connecter("lea", "x"));', solution: 'const comptes = { "lea": "empreinte-ok" };\n\nfunction connecter(nom, empreinte) {\n  if (!comptes[nom]) { return "Identifiants incorrects"; }\n  if (comptes[nom] !== empreinte) { return "Identifiants incorrects"; }\n  return "Bienvenue";\n}\n\nconsole.log(connecter("inconnu", "x"));\nconsole.log(connecter("lea", "x"));',
    attendu: { tests: [{ expression: 'connecter("inconnu", "x")', vaut: 'Identifiants incorrects', message: 'Un compte inconnu ne doit pas être signalé.' }, { expression: 'connecter("lea", "x")', vaut: 'Identifiants incorrects', message: 'Un mauvais mot de passe doit donner le même message.' }, { expression: 'connecter("lea", "empreinte-ok")', vaut: 'Bienvenue', message: 'La bonne connexion doit toujours marcher.' }] } }],
  questions: [
    { id: 'couches', q: 'Pourquoi plusieurs protections au lieu d’une très bonne ?', choix: ['Pour compliquer le code', 'Si l’une cède, les autres restent', 'Parce que c’est la mode'], bonne: 1, explication: 'On parle de défense en profondeur.' },
    { id: 'role', q: 'Où PokéBot lit-il le rôle de la personne ?', choix: ['Dans la session, sur le serveur', 'Dans l’adresse de la page', 'Dans un bouton'], bonne: 0, explication: 'Ce qui vient du navigateur peut être modifié par le visiteur.' },
    { id: 'temps', q: 'Pourquoi répondre dans le même temps, que le compte existe ou non ?', choix: ['Pour économiser l’énergie', 'Pour que la durée ne révèle rien', 'Pour tester le réseau'], bonne: 1, explication: 'Même une petite différence de temps peut donner une information.' },
    { id: 'entete', q: 'À quoi sert <code>X-Frame-Options: DENY</code> ?', choix: ['À chiffrer la page', 'À empêcher un autre site d’afficher PokéBot dans un cadre', 'À accélérer le site'], bonne: 1, explication: 'Un cadre invisible peut servir à piéger des clics.' },
    { id: 'erreur', q: 'Pourquoi ne pas écrire le nom tapé lors d’un échec ?', choix: ['Un mot de passe a pu être tapé dans la mauvaise case', 'Le journal est trop petit', 'C’est trop long'], bonne: 0, explication: 'Le journal ne doit contenir aucun secret, même par accident.' }
  ]
});
