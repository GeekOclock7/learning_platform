COURS.registre.notion({
  id: 'jeton-acces', titre: 'Les jetons d’accès', synonymes: ['token', 'jeton', 'oauth'],
  theme: 'services', niveau: 'intermédiaire', duree: '7 min', avant: ['api', 'reglages-secrets'],
  resume: 'Tu sauras pourquoi un service donne un laissez-passer temporaire au lieu de redemander le mot de passe.',
  html: String.raw`
<p>Envoyer son mot de passe à chaque demande serait risqué : plus il voyage, plus il peut être volé. Beaucoup de services le remplacent par un <b>jeton</b>, en anglais <i>token</i>.</p>
<div class="analogie"><p>À l’hôtel, tu montres ta carte d’identité une fois. On te donne une carte magnétique pour ta chambre. Si tu la perds, on la désactive, et elle cesse de marcher à la fin du séjour. Ta carte d’identité, elle, reste dans ta poche.</p></div>
<h2>En deux temps</h2>
<ol><li>Le programme montre son identifiant et son secret au service. Il reçoit un jeton, valable par exemple deux heures.</li><li>Il joint ensuite ce jeton à chaque demande :</li></ol>
<pre>Authorization: Bearer le-jeton-recu</pre>
<p><i>Bearer</i> veut dire « porteur » : <b>celui qui a le jeton a l’accès</b>. Il se protège donc comme un mot de passe.</p>
<p>La méthode la plus répandue pour distribuer ces jetons s’appelle <b>OAuth</b>. C’est elle qui se cache derrière « Se connecter avec… » : tu autorises un site sans lui donner ton mot de passe.</p>
<h2>Réutiliser, puis renouveler</h2>
<p>Le programme garde le jeton et le réutilise. Un peu avant la fin, il en demande un nouveau.</p>`,
  ateliers: [{ id: 'expiration', type: 'javascript', titre: 'Ce jeton est-il encore valable ?', consigne: '<p>Le temps est compté en secondes. Complète <code>valable</code> : elle doit répondre <code>true</code> seulement s’il reste <b>plus de 60 secondes</b> avant <code>fin</code>.</p>',
    indice: 'Le temps restant est <code>fin - maintenant</code>. Renvoie la comparaison : <code>return fin - maintenant &gt; 60;</code>',
    depart: 'function valable(fin, maintenant) {\n  return true;\n}\n\nconsole.log(valable(1000, 100));\nconsole.log(valable(1000, 980));', solution: 'function valable(fin, maintenant) {\n  return fin - maintenant > 60;\n}\n\nconsole.log(valable(1000, 100));\nconsole.log(valable(1000, 980));',
    attendu: { tests: [{ expression: 'valable(1000, 100)', vaut: true, message: 'Il reste 900 secondes : le jeton est valable.' }, { expression: 'valable(1000, 980)', vaut: false, message: 'Il ne reste que 20 secondes : mieux vaut en demander un nouveau.' }, { expression: 'valable(1000, 1200)', vaut: false, message: 'Le jeton est déjà périmé.' }] }, bravo: 'Cette marge évite qu’il expire au milieu d’une demande.' }],
  pieges: String.raw`<ul><li><b>Coller un jeton dans un message ou une capture.</b> Toute personne qui le voit peut s’en servir.</li>
<li><b>Demander un jeton à chaque appel.</b> C’est lent, et certains services le refusent.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Pourquoi un jeton expire-t-il ?', choix: ['Pour limiter les dégâts s’il est volé', 'Pour faire payer', 'Parce qu’il s’use'], bonne: 0, explication: 'Un jeton volé ne sert plus à rien après quelques heures.' },
    { id: 'porteur', q: '« Bearer » veut dire que…', choix: ['seul le propriétaire peut l’utiliser', 'toute personne qui a le jeton a l’accès', 'le jeton est gratuit'], bonne: 1, explication: 'C’est pour cela qu’il se protège comme un mot de passe.' },
    { id: 'usage', q: 'Que fait un bon programme de son jeton ?', choix: ['Il en demande un à chaque appel', 'Il le réutilise jusqu’à ce qu’il soit presque périmé', 'Il l’affiche dans la page'], bonne: 1, explication: 'C’est plus rapide et plus respectueux du service.' }
  ],
  retenir: ['Un jeton est un laissez-passer temporaire.', 'Celui qui le possède a l’accès.', 'On le réutilise, puis on le renouvelle avant la fin.']
});
