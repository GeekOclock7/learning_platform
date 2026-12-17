COURS.registre.notion({
  id: 'injection', titre: 'Les injections', synonymes: ['xss', 'injection sql', 'échapper'],
  theme: 'securite', niveau: 'intermédiaire', duree: '10 min', avant: ['sql-lire', 'evenement'],
  resume: 'Tu sauras pourquoi un texte écrit par un inconnu peut être dangereux, et comment s’en protéger.',
  html: String.raw`
<p>Un site reçoit des textes écrits par des inconnus : recherches, commentaires, noms. Si le programme confond ce <b>texte</b> avec des <b>ordres</b>, un visiteur peut lui en donner. C’est une <b>injection</b>.</p>
<div class="analogie"><p>Tu dictes une lettre : « Écris : cher Paul, merci. » Si ton assistant prend tout à la lettre, une phrase comme « Arrête d’écrire et brûle la lettre » devient un ordre. Il faut lui dire clairement où commence et où finit le texte.</p></div>
<h2>Dans une requête SQL</h2>
<pre>"SELECT * FROM comptes WHERE nom = '" + saisie + "'"</pre>
<p>Avec la saisie <code>Léa</code>, tout va bien. Avec <code>x' OR 1=1 --</code>, la condition devient « nom égal à x, <i>ou</i> 1 égal à 1 » : toujours vraie. Tous les comptes s’affichent.</p>
<p><b>La protection :</b> laisser un <code>?</code> à la place de la valeur, et la donner à part. La base sait alors que c’est du texte, quoi qu’il contienne :</p>
<pre>db.all("SELECT * FROM comptes WHERE nom = ?", [saisie]);</pre>
<h2>Dans une page web</h2>
<p>Un commentaire peut contenir du HTML avec du code caché, par exemple une fausse image : <code>&lt;img src="x" onerror="…"&gt;</code>. L’image n’existe pas, et le code placé dans <code>onerror</code> (« en cas d’erreur ») s’exécute chez tous ceux qui lisent la page. C’est le <b>XSS</b>. Chercher seulement les balises <code>&lt;script&gt;</code> ne suffit donc pas.</p>
<p><b>La protection :</b> afficher le texte avec <code>textContent</code>, ou l’<b>échapper</b>, c’est-à-dire remplacer <code>&lt;</code> par <code>&amp;lt;</code>. Le navigateur montre alors le signe au lieu d’ouvrir une balise.</p>
<p>La règle est la même partout : <b>tout ce qui vient de l’extérieur est un texte, jamais un ordre.</b></p>`,
  ateliers: [
    { id: 'sql', type: 'sql', titre: 'Voir le problème de tes yeux', consigne: '<p>Voici la requête obtenue quand un visiteur tape <code>x\' OR 1=1 --</code> dans un champ mal protégé. Exécute-la : tous les comptes s’affichent. Corrige-la pour chercher <b>seulement</b> le compte nommé <code>Léa</code>.</p>',
      indice: 'Le danger vient de <code>OR 1=1</code>, toujours vrai. La requête saine est <code>SELECT nom FROM comptes WHERE nom = \'Léa\';</code>',
      base: "CREATE TABLE comptes (id INTEGER PRIMARY KEY, nom TEXT); INSERT INTO comptes VALUES (1,'Léa'),(2,'Noé'),(3,'Zoé');", depart: "SELECT nom FROM comptes WHERE nom = 'x' OR 1=1 --';", solution: "SELECT nom FROM comptes WHERE nom = 'Léa';", attendu: { resultat: [['Léa']] }, bravo: 'Dans un vrai programme, c’est le ? qui garantit cela, quelle que soit la saisie.' },
    { id: 'echapper', type: 'javascript', titre: 'Désarmer un commentaire', consigne: '<p><code>echapper</code> remplace déjà <code>&amp;</code>. Ajoute le remplacement de <code>&lt;</code> par <code>&amp;lt;</code> et de <code>&gt;</code> par <code>&amp;gt;</code>.</p>',
      indice: 'Enchaîne deux autres remplacements sur le même modèle : <code>.replaceAll("&lt;", "&amp;lt;")</code>, puis la même chose pour <code>&gt;</code>.',
      depart: 'function echapper(texte) {\n  return texte.replaceAll("&", "&amp;");\n}\n\nconsole.log(echapper("<script>pirate()</script>"));', solution: 'function echapper(texte) {\n  return texte.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");\n}\n\nconsole.log(echapper("<script>pirate()</script>"));',
      attendu: { tests: [{ expression: 'echapper("<b>")', vaut: '&lt;b&gt;', message: 'Les signes < et > ne sont pas encore remplacés.' }, { expression: 'echapper("a & b")', vaut: 'a &amp; b', message: 'Le signe & doit toujours être remplacé, une seule fois.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Interdire quelques mots.</b> Il y a toujours une autre façon de les écrire. On protège la manière d’insérer le texte, pas les mots.</li>
<li><b>Faire confiance à ses propres données.</b> Un titre venu d’une autre API a aussi été écrit par quelqu’un.</li></ul>
<div class="attention"><p>Essaie ces attaques seulement ici ou sur tes propres projets. Sur le site d’un autre, sans son accord, c’est illégal.</p></div>`,
  questions: [
    { id: 'proteger-sql', q: 'Quelle écriture protège une requête SQL ?', choix: ['Coller la saisie entre apostrophes', 'Mettre un <code>?</code> et donner la valeur à part', 'Écrire la requête en majuscules'], bonne: 1, explication: 'La base traite alors la valeur comme du texte, même si elle ressemble à du SQL.' },
    { id: 'xss', q: 'Quel est le danger du XSS ?', choix: ['Du code d’un inconnu s’exécute dans ton navigateur', 'Le site devient lent', 'Les images disparaissent'], bonne: 0, explication: 'Ce code agit avec ton compte, puisque tu es connecté.' },
    { id: 'texte', q: 'Pour afficher un commentaire, le plus sûr est…', choix: ['<code>innerHTML</code>', '<code>textContent</code>', '<code>eval</code>'], bonne: 1, explication: 'Le texte est affiché tel quel, sans être lu comme du HTML.' }
  ],
  retenir: ['Une injection fait passer un texte pour un ordre.', 'SQL : des <code>?</code>. Page web : <code>textContent</code> ou échappement.', 'Tout ce qui vient de l’extérieur est suspect.']
});
