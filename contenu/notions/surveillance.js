COURS.registre.notion({
  id: 'surveillance', titre: 'Surveiller un programme', synonymes: ['supervision', 'chien de garde', 'watchdog', 'alerte', 'signe de vie'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '8 min', avant: ['service', 'tache-de-fond'],
  resume: 'Tu sauras faire en sorte qu’une panne se signale toute seule, même quand rien ne s’affiche.',
  html: String.raw`
<p>La pire panne n’est pas celle qui fait du bruit. C’est celle que personne ne remarque : une sauvegarde qui ne se fait plus depuis un mois. Un programme qui tourne seul doit donc donner de ses nouvelles.</p>
<h2>Le signe de vie</h2>
<p>Toutes les deux minutes, par exemple, il écrit « en vie » dans son journal. Si ces lignes s’arrêtent à 3 h 12, tu sais quand la panne a commencé.</p>
<h2>La date du dernier succès</h2>
<p>Note quand chaque tâche a <b>réussi</b> pour la dernière fois. Une erreur se voit. Une tâche qui ne démarre plus n’écrit aucune erreur ; seule sa dernière date, de plus en plus ancienne, la trahit.</p>
<h2>Le chien de garde</h2>
<p>Un <b>chien de garde</b>, <i>watchdog</i> en anglais, attend un signe de vie. S’il n’en reçoit plus, il agit : il redémarre le programme, ou même la machine.</p>
<div class="analogie"><p>Un randonneur appelle sa famille chaque soir. S’il n’appelle pas, elle prévient les secours. Elle n’attend pas un message qui dirait « je suis perdu ».</p></div>
<h2>Prévenir sans fatiguer</h2>
<ul><li>Une alerte doit demander une <b>action</b>. Sinon, c’est une simple information ;</li><li>ne répète pas la même toutes les minutes : une fois par heure, ou par jour, suffit ;</li><li>surveille aussi les <b>résultats</b> : « zéro élément trouvé » peut cacher une panne.</li></ul>
<h2>Vérifier vraiment</h2>
<p>« Le service tourne » ne veut pas dire « le site marche ». Un bon contrôle fait comme un visiteur : il ouvre la page et vérifie ce qu’il reçoit.</p>
<h2>Regarder depuis l’extérieur</h2>
<p>Si le serveur s’éteint, il ne peut pas prévenir. Une <b>autre</b> machine ouvre donc la page régulièrement, comme un visiteur :</p>
<ol><li>un échec isolé arrive : on attend le deuxième de suite avant d’alerter ;</li><li>on vérifie d’abord sa propre connexion : la panne est peut-être de ce côté ;</li><li>au retour, un message donne la <b>durée</b> de la panne.</li></ol>`,
  ateliers: [
    { id: 'retard', type: 'javascript', titre: 'Repérer le silence', consigne: '<p><code>enRetard</code> reçoit des tâches et l’heure actuelle. Elle doit renvoyer les <b>noms</b> de celles dont le dernier succès date de <b>plus de 48 heures</b>.</p>', indice: '<code>taches.filter(t =&gt; maintenant - t.succes &gt; 48).map(t =&gt; t.nom)</code>', depart: 'const taches = [\n  { nom: "sauvegarde", succes: 20 },\n  { nom: "ménage", succes: 95 }\n];\n\nfunction enRetard(taches, maintenant) {\n  return [];\n}\n\nconsole.log(enRetard(taches, 100));', solution: 'const taches = [\n  { nom: "sauvegarde", succes: 20 },\n  { nom: "ménage", succes: 95 }\n];\n\nfunction enRetard(taches, maintenant) {\n  return taches.filter(t => maintenant - t.succes > 48).map(t => t.nom);\n}\n\nconsole.log(enRetard(taches, 100));', attendu: { tests: [{ expression: 'enRetard(taches, 100).join()', vaut: 'sauvegarde', message: 'À l’heure 100, seule la sauvegarde est en retard.' }, { expression: 'enRetard(taches, 60).length', vaut: 0, message: 'À l’heure 60, aucune tâche n’est en retard.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Trop d’alertes.</b> On finit par ne plus les lire, et la vraie passe inaperçue.</li>
<li><b>Une alerte envoyée par la machine en panne.</b> Si elle est éteinte, elle ne prévient personne. Un contrôle venu d’ailleurs complète le sien.</li></ul>`,
  questions: [
    { id: 'silence', q: 'Une tâche ne démarre plus du tout. Comment le voir ?', choix: ['Sa dernière réussite est de plus en plus ancienne', 'Elle écrit une erreur', 'L’écran devient rouge'], bonne: 0, explication: 'Ce qui ne tourne pas ne peut rien écrire.' },
    { id: 'chien', q: 'Que fait un chien de garde ?', choix: ['Il bloque les virus', 'Il agit s’il ne reçoit plus de signe de vie', 'Il sauvegarde la base'], bonne: 1, explication: 'Souvent, il redémarre ce qui est bloqué.' },
    { id: 'alerte', q: 'Quelle alerte est utile ?', choix: ['« Tout va bien », chaque minute', 'La même erreur 500 fois', '« Pas de sauvegarde depuis 48 h »'], bonne: 2, explication: 'Elle est rare, claire, et demande une action.' }
  ],
  retenir: ['Un silence peut être une panne.', 'Surveille la date du dernier succès, pas seulement les erreurs.', 'Une bonne alerte est rare et demande une action.']
});
