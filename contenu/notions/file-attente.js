COURS.registre.notion({
  id: 'file-attente', titre: 'File d’attente et bon rythme', synonymes: ['file d’attente', 'queue', 'priorité', 'disjoncteur', 'rythme'],
  theme: 'services', niveau: 'intermédiaire', duree: '9 min', avant: ['tache-de-fond', 'api'],
  resume: 'Tu sauras traiter beaucoup de demandes sans saturer une machine ni un service.',
  html: String.raw`
<p>Cent photos arrivent d’un coup. Les traiter toutes ensemble bloquerait la machine. On les met en <b>file d’attente</b> : la première arrivée est la première traitée, une par une.</p>
<div class="analogie"><p>À la boulangerie, dix clients entrent en même temps. Personne ne crie sa commande : chacun attend son tour, et tout le monde est servi.</p></div>
<pre>const file = [];
file.push("photo 1");       // se met au bout
file.push("photo 2");
const suivante = file.shift(); // prend la première</pre>
<h2>Les urgences d’abord</h2>
<p>Parfois, l’ordre d’arrivée ne suffit pas. On donne alors une <b>priorité</b> : les demandes d’une personne qui attend passent avant le ménage de la nuit. À égalité, la plus ancienne passe d’abord. Ainsi, aucune n’est oubliée.</p>
<h2>Étaler un budget</h2>
<p>Un service t’autorise 1 000 demandes par jour. Tout dépenser en une heure te laisse aveugle jusqu’au lendemain. Divise plutôt le temps restant par les demandes restantes :</p>
<pre>const pause = secondesRestantes / demandesRestantes;</pre>
<p>S’il reste 10 000 secondes et 500 demandes, cela fait une demande toutes les 20 secondes.</p>
<h2>Quand le service refuse</h2>
<ul><li><b>Attends de plus en plus longtemps</b> entre deux essais : 1 minute, puis 2, puis 4 ;</li><li>après plusieurs échecs, <b>arrête d’essayer</b> un moment. Ce réglage s’appelle un <b>disjoncteur</b>, comme celui qui coupe le courant ;</li><li>préviens quelqu’un si cela dure.</li></ul>`,
  ateliers: [
    { id: 'ordre', type: 'javascript', titre: 'Servir dans l’ordre', consigne: '<p>Complète <code>traiter</code> : tant que la file n’est pas vide, prends le <b>premier</b> élément et ajoute-le à <code>faits</code>.</p>', indice: 'Dans la boucle : <code>faits.push(file.shift());</code>', depart: 'function traiter(file) {\n  const faits = [];\n  for (let i = file.length; i > 0; i--) {\n    // À compléter\n  }\n  return faits;\n}\n\nconsole.log(traiter(["Léa", "Noé", "Zoé"]));', solution: 'function traiter(file) {\n  const faits = [];\n  for (let i = file.length; i > 0; i--) {\n    faits.push(file.shift());\n  }\n  return faits;\n}\n\nconsole.log(traiter(["Léa", "Noé", "Zoé"]));', attendu: { tests: [{ expression: 'traiter(["a", "b", "c"]).join()', vaut: 'a,b,c', message: 'Les éléments devraient sortir dans leur ordre d’arrivée.' }, { expression: '(() => { const f = ["a", "b"]; traiter(f); return f.length; })()', vaut: 0, message: 'À la fin, la file devrait être vide.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Réessayer sans pause.</b> Tu aggraves la panne du service, et il risque de te bloquer.</li>
<li><b>Laisser la file grandir sans limite.</b> Si les demandes arrivent plus vite qu’elles ne partent, la mémoire finit par se remplir.</li></ul>`,
  questions: [
    { id: 'role', q: 'Dans une file d’attente simple, laquelle est traitée d’abord ?', choix: ['La première arrivée', 'La dernière arrivée', 'La plus courte'], bonne: 0, explication: 'Comme à la caisse d’un magasin.' },
    { id: 'rythme', q: 'Il reste 600 secondes et 60 demandes. Quelle pause entre deux demandes ?', choix: ['1 seconde', '10 secondes', '60 secondes'], bonne: 1, explication: '600 divisé par 60.' },
    { id: 'refus', q: 'Un service refuse tes demandes depuis dix minutes. Que faire ?', choix: ['Envoyer deux fois plus de demandes', 'Changer de nom', 'Espacer les essais, puis faire une pause'], bonne: 2, explication: 'Insister aggrave la situation.' }
  ],
  retenir: ['Une file traite les demandes une par une, dans l’ordre.', 'Temps restant divisé par demandes restantes donne le bon rythme.', 'Face à un refus, on espace les essais.']
});
