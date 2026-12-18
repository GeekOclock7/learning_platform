COURS.registre.chapitre({
  id: 'acces', projet: 'site-notation', titre: 'Qui a le droit d’entrer ?',
  resume: 'Tu sauras comment le site décide, à chaque page, de laisser passer ou non.',
  notions: ['authentification', 'validation', 'limiter-essais', 'tester'],
  exemples: {
    'authentification': { section: 'deux-controles-plutot-qu-un', texte: 'le droit vérifié à l’entrée, puis dans chaque action.' },
    'validation': { section: 'les-roles', texte: 'un testeur débutant dont le travail est relu.' },
    'limiter-essais': { section: 'bloquer-sans-punir-les-innocents', texte: 'une limite qui gênait toute une école.' },
    'tester': { section: 'un-test-contre-l-oubli', texte: 'un contrôle qui trouve les pages oubliées.' }
  },
  html: String.raw`
<div class="note"><p>Les extraits de ce chapitre sont réécrits pour le cours. Les limites exactes du vrai site ne sont pas données.</p></div>
<h2>Les rôles</h2>
<table><tr><th>Rôle</th><th>Droits</th></tr>
<tr><td>lecteur</td><td>ses listes, ses commentaires, ses votes</td></tr>
<tr><td>testeur</td><td>ses jeux, ses tests, ses articles</td></tr>
<tr><td>administrateur</td><td>tout</td></tr></table>
<p>Un testeur peut être « de confiance » : il publie seul. Sinon, son travail est envoyé à l’administrateur, qui le publie ou le refuse en donnant une raison.</p>
<h2>Le garde d’entrée</h2>
<p>Un fichier s’exécute avant chaque page. Il pose toujours les questions dans le même ordre :</p>
<ol><li>L’adresse est-elle la bonne ? Sinon, rediriger.</li>
<li>Ce visiteur va-t-il trop vite ?</li>
<li>La page est-elle publique ?</li>
<li>Sinon, est-il connecté ?</li>
<li>Son rôle suffit-il ?</li></ol>
<p>L’ordre compte. Refuser vite une demande abusive évite de faire travailler la base pour rien.</p>
<h2>Deux contrôles plutôt qu’un</h2>
<p>Le garde ne suffit pas. Une action serveur peut être appelée depuis n’importe quelle page. Chacune commence donc par vérifier le rôle :</p>
<pre>async function exigerAdmin() {
  const compte = await compteConnecte();
  if (!compte || compte.role !== "admin") throw new Error("Accès réservé.");
  return compte;
}</pre>
<h2>Un test contre l’oubli</h2>
<p>Le vrai danger est d’ajouter une page et d’oublier de dire qui peut la voir. Un test automatique parcourt donc tout le dossier des pages. Chacune doit être classée : publique, réservée aux membres, page de compte ou route de données. Une page non classée fait échouer le test, et la mise en ligne s’arrête.</p>
<p>C’est une excellente idée à reprendre : plutôt que de compter sur sa mémoire, on fait vérifier la <b>liste complète</b> par un programme.</p>
<h2>Bloquer sans punir les innocents</h2>
<p>Au début, des lecteurs d’une même école ou d’un même réseau mobile se bloquaient entre eux. Ils partagent la même adresse. De plus, Next.js prépare à l’avance les pages des liens visibles : ces demandes cachées comptaient aussi.</p>
<p>La solution : tenir compte de ces demandes cachées dans le calcul. Et quand une limite est atteinte, le visiteur voit une vraie page qui explique d’attendre un peu, avec le code <code>429</code>.</p>
<h2>Gérer les comptes et les rôles</h2>
<p>L’administrateur voit la liste des comptes et peut changer un rôle, accorder un badge ou supprimer un compte. Les règles de décision sont des <b>fonctions pures</b>, séparées de la base : on les teste sans serveur. Elles empêchent notamment qu’une action laisse le site sans aucun administrateur. Voici un exemple <b>réécrit</b>, qui n’est pas le code du projet :</p><pre>function erreurChangementRole(cible, nouveauRole, nbAdmins) {
  if (cible.role === "admin" &amp;&amp; nouveauRole !== "admin" &amp;&amp; nbAdmins &lt;= 1)
    return "Il doit rester un administrateur.";
  return null; // null : autorisé
}</pre><p>Chaque action est revérifiée sur le serveur : un bouton caché dans la page ne protège jamais rien.</p>
<h2>Les pages des testeurs</h2>
<p>Une page publique présente chaque testeur : sa présentation, écrite dans l’espace de notation, ses derniers tests et sa note moyenne. Savoir qui écrit inspire confiance, et la moyenne aide à situer un testeur sévère ou généreux.</p>`,
  ateliers: [
    { id: 'exercice-oubli', type: 'javascript', titre: 'Trouver la page oubliée', consigne: '<p>Complète <code>pagesOubliees</code> : elle renvoie les pages qui ne sont dans <b>aucune</b> des deux listes.</p>', indice: '<code>return pages.filter(p =&gt; !publiques.includes(p) &amp;&amp; !membres.includes(p));</code>', depart: 'const publiques = ["/", "/classement"];\nconst membres = ["/mes-listes"];\n\nfunction pagesOubliees(pages) {\n  return [];\n}\n\nconsole.log(pagesOubliees(["/", "/classement", "/mes-listes", "/statistiques"]));', solution: 'const publiques = ["/", "/classement"];\nconst membres = ["/mes-listes"];\n\nfunction pagesOubliees(pages) {\n  return pages.filter(p => !publiques.includes(p) && !membres.includes(p));\n}\n\nconsole.log(pagesOubliees(["/", "/classement", "/mes-listes", "/statistiques"]));', attendu: { tests: [{ expression: 'pagesOubliees(["/", "/classement", "/mes-listes", "/statistiques"]).join()', vaut: '/statistiques', message: 'La page /statistiques n’est classée nulle part.' }, { expression: 'pagesOubliees(["/", "/mes-listes"]).length', vaut: 0, message: 'Ici, toutes les pages sont classées.' }] } }
  ],
  questions: [
    { id: 'ordre', q: 'Pourquoi vérifier la vitesse du visiteur avant de lire la base ?', choix: ['Pour ne pas travailler pour une demande abusive', 'Pour l’afficher', 'Par habitude'], bonne: 0, explication: 'Un refus rapide coûte peu.' },
    { id: 'oubli', q: 'Quelqu’un ajoute une page et oublie de choisir qui peut la voir. Que se passe-t-il ?', choix: ['Elle devient publique', 'Un test échoue et bloque la mise en ligne', 'Rien'], bonne: 1, explication: 'Le test parcourt toutes les pages.' },
    { id: 'ecole', q: 'Pourquoi des élèves se bloquaient-ils entre eux ?', choix: ['Ils avaient le même mot de passe', 'Le site était en panne', 'Ils partageaient la même adresse'], bonne: 2, explication: 'Une limite par adresse touche tout le groupe.' },
    { id: 'roles-pures', q: 'Pourquoi écrire les règles comme des fonctions pures ?', choix: ['Pour les tester sans base ni navigateur', 'Pour qu’elles soient secrètes', 'Pour aller plus vite en ligne'], bonne: 0, explication: 'Une entrée, une réponse, rien d’autre.' },
    { id: 'roles-admin', q: 'Quel risque évite la règle « il doit rester un administrateur » ?', choix: ['Un site trop lent', 'Des notes fausses', 'Plus personne ne pourrait gérer le site'], bonne: 2, explication: 'Une erreur de clic ne doit pas verrouiller le site.' },
    { id: 'testeurs-moyenne', q: 'À quoi sert la note moyenne d’un testeur ?', choix: ['À le classer', 'À situer sa sévérité', 'À calculer la note finale'], bonne: 1, explication: 'Un 70 ne veut pas dire la même chose chez tout le monde.' }
  ]
});
