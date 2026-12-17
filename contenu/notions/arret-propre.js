COURS.registre.notion({
  id: 'arret-propre', titre: 'Arrêter et relancer proprement', synonymes: ['SIGTERM', 'code de sortie', 'superviseur', 'programme enfant', 'arrêt propre'],
  theme: 'exploitation', niveau: 'avancé', duree: '9 min', avant: ['service', 'transaction'],
  resume: 'Tu sauras comment un programme se ferme sans rien abîmer, et comment un autre le relance.',
  html: String.raw`
<p>Débrancher un ordinateur en pleine écriture peut abîmer un fichier. Pour un programme, c’est pareil. Il lui faut quelques secondes pour finir ce qu’il fait.</p>
<h2>Demander, puis insister</h2>
<p>Linux prévient un programme avec un <b>signal</b>, un petit message du système :</p>
<ul><li><b>SIGTERM</b> : « merci de t’arrêter ». Le programme peut finir son travail ;</li><li><b>SIGINT</b> : la même demande, envoyée par <code>Ctrl + C</code> ;</li><li><b>SIGKILL</b> : arrêt immédiat, sans lui demander son avis. Le système s’en sert si le programme tarde trop.</li></ul>
<pre>process.on("SIGTERM", async () =&gt; {
  await finirLesTaches();
  await fermerLaBase();
  process.exit(0);
});</pre>
<div class="analogie"><p>Un magasin ferme à 19 h. On n’accepte plus de clients, on sert ceux qui sont là, on range la caisse, puis on éteint.</p></div>
<h2>Le code de sortie</h2>
<p>En s’arrêtant, un programme laisse un nombre. <b>0</b> veut dire « tout va bien ». Un autre nombre signale un problème, ou une demande particulière.</p>
<h2>Celui qui surveille</h2>
<p>Un <b>superviseur</b> lance un autre programme, son <b>enfant</b>, et le relance s’il tombe. Sous Linux, systemd joue ce rôle. Le code de sortie lui dit quoi faire :</p>
<table><tr><th>Code</th><th>Décision</th></tr><tr><td>0</td><td>arrêt voulu : ne rien relancer</td></tr><tr><td>autre</td><td>problème : relancer, après quelques secondes</td></tr></table>
<p>Cette petite pause évite qu’un programme cassé redémarre cent fois par minute.</p>`,
  ateliers: [
    { id: 'relancer', type: 'javascript', titre: 'Décider de relancer', consigne: '<p>Tu es le superviseur. <code>decider</code> doit renvoyer <code>"laisser"</code> si le code est 0, quel que soit le nombre d’échecs, et sinon <code>"relancer"</code>. Mais après <b>5 échecs</b> ou plus, renvoie <code>"prévenir"</code>.</p>', indice: 'Commence par le code 0, puis teste <code>echecs &gt;= 5</code>, et finis par <code>return "relancer";</code>', depart: 'function decider(code, echecs) {\n  return "relancer";\n}\n\nconsole.log(decider(0, 0), decider(1, 2), decider(1, 5));', solution: 'function decider(code, echecs) {\n  if (code === 0) { return "laisser"; }\n  if (echecs >= 5) { return "prévenir"; }\n  return "relancer";\n}\n\nconsole.log(decider(0, 0), decider(1, 2), decider(1, 5));', attendu: { tests: [{ expression: 'decider(0, 0)', vaut: 'laisser', message: 'Un code 0 est un arrêt voulu.' }, { expression: 'decider(1, 2)', vaut: 'relancer', message: 'Après une erreur, il faut relancer.' }, { expression: 'decider(1, 5)', vaut: 'prévenir', message: 'Après 5 échecs, il faut prévenir quelqu’un.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Fermer la base avant les tâches.</b> Celles qui tournent encore échouent. Arrête d’abord les tâches, puis la base dont elles ont besoin.</li>
<li><b>Attendre sans limite.</b> Une tâche bloquée empêcherait l’arrêt. On fixe un délai maximal.</li></ul>`,
  questions: [
    { id: 'zero', q: 'Que veut dire le code de sortie 0 ?', choix: ['Tout va bien', 'Une erreur', 'Redémarre-moi'], bonne: 0, explication: 'C’est la convention partout, sous Linux comme sous Windows.' },
    { id: 'signal', q: 'Quel signal laisse au programme le temps de finir ?', choix: ['SIGKILL', 'SIGTERM', 'Aucun'], bonne: 1, explication: 'SIGKILL l’arrête aussitôt, sans le prévenir.' },
    { id: 'ordre', q: 'Dans quel ordre fermer ?', choix: ['Finir les tâches, puis fermer la base', 'Fermer la base, puis finir les tâches', 'Peu importe'], bonne: 0, explication: 'Les tâches ont encore besoin de la base.' }
  ],
  retenir: ['On demande d’abord, on force seulement en dernier.', 'Le code de sortie 0 veut dire « tout va bien ».', 'Un superviseur relance un programme tombé, après une pause.']
});
