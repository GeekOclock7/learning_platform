COURS.registre.notion({
  id: 'dates-fuseaux', titre: 'Dates, durées et fuseaux horaires', synonymes: ['date', 'fuseau horaire', 'UTC', 'milliseconde', 'timestamp'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '8 min', avant: ['fonction', 'objet'],
  resume: 'Tu sauras calculer une durée et éviter le piège du mauvais fuseau horaire.',
  html: String.raw`
<p>Pour un humain, une date s’écrit « 3 mars à 14 h ». Pour un programme, c’est un nombre : les <b>millisecondes</b> écoulées depuis le 1er janvier 1970. Une milliseconde est un millième de seconde.</p>
<pre>const maintenant = Date.now();
const UN_JOUR = 24 * 60 * 60 * 1000;
const hier = maintenant - UN_JOUR;</pre>
<p>Avec des nombres, calculer devient simple : une durée est une soustraction, « il y a 7 jours » aussi. Écrire <code>24 * 60 * 60 * 1000</code> est plus clair que <code>86400000</code> : on voit les heures, les minutes, les secondes.</p>
<h2>Quelle heure est-il ? Ça dépend où</h2>
<p>Quand il est minuit à Paris, il est 15 h la veille en Californie. La Terre est découpée en <b>fuseaux horaires</b>. Pour s’entendre, les programmes utilisent une heure de référence, <b>UTC</b>, la même partout.</p>
<div class="analogie"><p>Un rendez-vous téléphonique avec quelqu’un à l’étranger : « à 9 h » ne suffit pas. Il faut dire 9 h <b>où</b>.</p></div>
<pre>new Date().toLocaleDateString("fr-FR", { timeZone: "America/Los_Angeles" })</pre>
<p>Cette ligne donne la date du jour en Californie, écrite à la française.</p>
<h2>La bonne habitude</h2>
<ul><li><b>Garde</b> les dates en UTC ou en millisecondes ;</li><li><b>affiche</b>-les dans le fuseau du lecteur ;</li><li>pour un tri, écris l’année d’abord : <code>2026-03-09</code> se range bien, <code>09/03/2026</code> non.</li></ul>
<h2>Une date qui n’existe pas</h2>
<p>La forme <code>2026-03-09</code> vient d’une norme, <b>ISO 8601</b>. Un <code>Z</code> à la fin, comme dans <code>2026-03-09T14:00:00Z</code>, veut dire UTC.</p>
<p>Une date bien écrite peut être impossible, comme le 31 février. JavaScript ne refuse pas toujours : il glisse au 3 mars. Pour le repérer, on recrée la date, puis on compare :</p>
<pre>const d = new Date("2026-02-31T12:00:00Z");
d.toISOString().slice(0, 10)   // "2026-03-03", différent : date refusée</pre>`,
  ateliers: [
    { id: 'recent', type: 'javascript', titre: 'Moins de sept jours', consigne: '<p><code>estRecent</code> doit dire si une date a <b>moins de 7 jours</b>. Les deux valeurs sont en millisecondes.</p>', indice: 'La durée écoulée est <code>maintenant - date</code>. Compare-la à <code>7 * UN_JOUR</code>.', depart: 'const UN_JOUR = 24 * 60 * 60 * 1000;\n\nfunction estRecent(date, maintenant) {\n  return true;\n}\n\nconsole.log(estRecent(Date.now() - 2 * UN_JOUR, Date.now()));', solution: 'const UN_JOUR = 24 * 60 * 60 * 1000;\n\nfunction estRecent(date, maintenant) {\n  return maintenant - date < 7 * UN_JOUR;\n}\n\nconsole.log(estRecent(Date.now() - 2 * UN_JOUR, Date.now()));', attendu: { tests: [{ expression: 'estRecent(0, 2 * 24 * 60 * 60 * 1000)', vaut: true, message: 'Une date d’il y a 2 jours est récente.' }, { expression: 'estRecent(0, 10 * 24 * 60 * 60 * 1000)', vaut: false, message: 'Une date d’il y a 10 jours n’est pas récente.' }] } }
  ],
  pieges: String.raw`<ul><li><b>« Par jour » sans préciser.</b> Un service peut remettre son compteur à zéro à minuit, mais dans son pays. Vérifie lequel.</li>
<li><b>Croire qu’un jour dure toujours 24 h.</b> Au changement d’heure, une journée en dure 23 ou 25.</li></ul>`,
  questions: [
    { id: 'milli', q: 'Que représente <code>60 * 1000</code> ?', choix: ['Une minute en millisecondes', 'Une heure en secondes', 'Mille minutes'], bonne: 0, explication: '60 secondes de 1 000 millisecondes.' },
    { id: 'minuit', q: 'Un service américain compte tes demandes « par jour ». Quand repart-il à zéro ?', choix: ['Toujours à minuit chez toi', 'À minuit dans le fuseau choisi par le service', 'Jamais'], bonne: 1, explication: 'Il faut lire sa documentation, ou le mesurer.' },
    { id: 'garder', q: 'Sous quelle forme garder une date ?', choix: ['En UTC ou en millisecondes', 'En toutes lettres', 'Dans le fuseau de chaque visiteur'], bonne: 0, explication: 'On la traduit seulement au moment de l’afficher.' }
  ],
  retenir: ['Une date est un nombre de millisecondes.', 'Une heure n’a de sens qu’avec son fuseau.', 'Garde en UTC, affiche dans le fuseau du lecteur.']
});
