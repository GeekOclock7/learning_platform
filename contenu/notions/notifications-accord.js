COURS.registre.notion({
  id: 'notifications-accord', titre: 'Prévenir sans déranger', synonymes: ['notification', 'newsletter', 'désinscription', 'opt-in', 'consentement'],
  theme: 'communaute', niveau: 'intermédiaire', duree: '7 min', avant: ['envoi-emails', 'jeton-signe'],
  resume: 'Tu sauras envoyer des messages que les gens ont demandés, et les laisser arrêter facilement.',
  html: String.raw`
<p>Une réponse à ton message, une nouveauté attendue : être prévenu est utile. Vingt messages par jour, non. Un bon site demande l’accord, limite, et laisse partir.</p>
<h2>Demander d’abord</h2>
<p>On parle d’<b>opt-in</b> quand la personne choisit elle-même de recevoir des messages. La case n’est donc jamais cochée d’avance. Les messages indispensables, comme un lien de mot de passe, sont à part.</p>
<div class="analogie"><p>Une boîte aux lettres avec l’autocollant « pas de publicité ». On y dépose seulement ce qui a été demandé.</p></div>
<h2>Choisir le bon canal</h2>
<table><tr><th>Événement</th><th>Sur le site</th><th>Par e-mail</th></tr><tr><td>quelqu’un te répond</td><td>oui</td><td>si tu l’as choisi</td></tr><tr><td>quelqu’un aime ton message</td><td>oui</td><td>non</td></tr><tr><td>la lettre du mois</td><td>non</td><td>si tu es abonné</td></tr></table>
<h2>Fixer un plafond</h2>
<p>Un nombre maximal d’e-mails par jour protège le membre, mais aussi le site : les services d’envoi ont leurs propres limites. Le reste attend sur le site, ou part le lendemain.</p>
<h2>Partir en un clic</h2>
<p>Chaque message contient un lien de désinscription qui marche <b>sans se connecter</b>. Pour que personne ne puisse désabonner quelqu’un d’autre, ce lien est signé.</p>`,
  ateliers: [
    { id: 'plafond', type: 'javascript', titre: 'Ne pas dépasser le plafond', consigne: '<p><code>doitEnvoyer</code> répond vrai seulement si le membre a <b>donné son accord</b> et a reçu <b>moins de 3</b> e-mails aujourd’hui.</p>', indice: '<code>return membre.accord &amp;&amp; membre.recus &lt; 3;</code>', depart: 'function doitEnvoyer(membre) {\n  return true;\n}\n\nconsole.log(doitEnvoyer({ accord: true, recus: 1 }));\nconsole.log(doitEnvoyer({ accord: false, recus: 0 }));', solution: 'function doitEnvoyer(membre) {\n  return membre.accord && membre.recus < 3;\n}\n\nconsole.log(doitEnvoyer({ accord: true, recus: 1 }));\nconsole.log(doitEnvoyer({ accord: false, recus: 0 }));', attendu: { tests: [{ expression: 'doitEnvoyer({ accord: true, recus: 2 })', vaut: true, message: 'Deux e-mails reçus : le troisième est permis.' }, { expression: 'doitEnvoyer({ accord: true, recus: 3 })', vaut: false, message: 'Après trois e-mails, il faut s’arrêter.' }, { expression: 'doitEnvoyer({ accord: false, recus: 0 })', vaut: false, message: 'Sans accord, rien ne part.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Cacher le lien de désinscription.</b> Les gens classent alors le message comme indésirable, et tous tes envois en souffrent.</li>
<li><b>Prévenir pour tout.</b> À force, plus personne ne lit, même ce qui compte.</li></ul>`,
  questions: [
    { id: 'accord', q: 'Que veut dire « opt-in » ?', choix: ['La case est cochée d’avance', 'La personne choisit elle-même de recevoir', 'Le message est obligatoire'], bonne: 1, explication: 'Sans ce choix, on n’envoie rien de facultatif.' },
    { id: 'sortie', q: 'Pourquoi signer le lien de désinscription ?', choix: ['Pour qu’il agisse seulement sur le bon compte', 'Pour le rendre plus joli', 'Pour l’envoyer plus vite'], bonne: 0, explication: 'Sinon, il suffirait de changer un numéro.' },
    { id: 'utile', q: 'Il faut se connecter pour se désabonner.', vf: false, explication: 'Un clic doit suffire.' }
  ],
  retenir: ['On demande l’accord avant d’écrire.', 'Un plafond évite de fatiguer les gens.', 'La désinscription se fait en un clic, avec un lien signé.']
});
