COURS.registre.notion({
  id: 'terminal', titre: 'Le terminal', synonymes: ['terminal', 'console', 'ligne de commande', 'bash', 'PowerShell'],
  theme: 'terminal', niveau: 'débutant', duree: '8 min', avant: ['programme'],
  resume: 'Tu sauras ce qu’est un terminal, pourquoi on s’en sert, et tu taperas ta première commande.',
  html: String.raw`
<p>D’habitude, tu donnes des ordres à l’ordinateur en cliquant. Dans un <b>terminal</b>, tu les écris. Tu tapes une ligne, tu appuies sur <kbd>Entrée</kbd>, et l’ordinateur répond par du texte.</p>
<p>Une ligne que tu tapes s’appelle une <b>commande</b>.</p>
<div class="analogie"><p>Cliquer, c’est montrer un plat du doigt sur la carte d’un restaurant. Le terminal, c’est passer commande en parlant : il faut connaître les mots, mais tu peux être bien plus précis.</p></div>
<h2>Pourquoi s’en servir ?</h2>
<ul><li>Les ordinateurs qui font tourner les sites web n’ont souvent ni écran ni souris : on les pilote avec du texte.</li>
<li>Une commande peut traiter mille fichiers aussi vite qu’un seul.</li>
<li>Une commande se note, se copie et se refait exactement de la même façon.</li></ul>
<h2>À quoi ça ressemble</h2>
<pre>eleve@cours:~$ echo Bonjour
Bonjour
eleve@cours:~$</pre>
<p>Le début, <code>eleve@cours:~$</code>, est écrit par l’ordinateur. Il s’appelle l’<b>invite</b> et veut dire « je t’écoute ». <b>Tu ne le tapes jamais.</b> Tu tapes seulement ce qui suit, ici <code>echo Bonjour</code>.</p>
<p><code>echo</code> est une commande très simple : elle affiche le texte que tu lui donnes.</p>
<h2>Deux familles</h2>
<p>Sous Linux, le programme qui comprend tes commandes s’appelle le plus souvent <b>bash</b>. Sous Windows, c’est <b>PowerShell</b>. L’idée est la même, mais certaines commandes changent. Tu verras les deux.</p>
<h2>En ouvrir un vrai</h2>
<ul><li><b>Windows</b> : ouvre le menu Démarrer, tape « PowerShell », puis Entrée. Pour installer ou régler le système, il faut parfois choisir « Exécuter en tant qu’administrateur ». Ne le fais que si c’est demandé.</li><li><b>Linux</b> et <b>macOS</b> : cherche « Terminal » parmi les applications.</li></ul>
<div class="note"><p>Les terminaux de ces cours sont <b>simulés</b>. Ils imitent un vrai terminal, avec de faux fichiers. Tu peux tout essayer, même supprimer : ton ordinateur ne risque rien.</p></div>`,
  ateliers: [{
    id: 'premiere', type: 'terminal', systeme: 'linux', titre: 'Ta première commande',
    consigne: '<p>Clique dans le terminal, puis fais-lui afficher le mot <code>Bonjour</code>. Termine par Entrée.</p>',
    indice: 'La commande qui affiche un texte est <code>echo</code>. Mets un espace, puis le texte.',
    fichiers: {}, solution: ['echo Bonjour'], attendu: [{ affiche: 'Bonjour' }], bravo: 'Tu viens de donner un ordre à un ordinateur par écrit.'
  }],
  pieges: String.raw`<ul><li><b>Oublier l’espace.</b> <code>echoBonjour</code> est pour l’ordinateur un seul mot inconnu.</li>
<li><b>Recopier l’invite.</b> Dans un exemple, ne tape ni <code>eleve@cours:~$</code>, ni <code>PS C:\&gt;</code>.</li>
<li><b>Un mot de passe semble ne pas s’écrire.</b> Dans un vrai terminal, rien ne s’affiche quand tu le tapes. C’est voulu, pour que personne ne le lise.</li></ul>`,
  questions: [
    { id: 'invite', q: 'Dans <code>eleve@cours:~$ ls</code>, que dois-tu taper ?', choix: ['Toute la ligne', '<code>ls</code>', '<code>$ ls</code>'], bonne: 1, explication: 'Le début est l’invite, écrite par l’ordinateur. Tu tapes seulement ce qui la suit.' },
    { id: 'entree', q: 'Une commande est exécutée dès que tu écris sa dernière lettre.', vf: false, explication: 'Rien ne se passe avant la touche Entrée. Tu as donc toujours le temps de relire.' },
    { id: 'windows', q: 'Quel programme comprend tes commandes sous Windows ?', choix: ['bash', 'PowerShell', 'echo'], bonne: 1, explication: 'PowerShell comprend les commandes sous Windows. bash joue ce rôle sur la plupart des Linux.' }
  ],
  retenir: ['Un terminal sert à donner des ordres par écrit.', 'L’invite est écrite par l’ordinateur : on ne la tape pas.', 'Rien ne s’exécute avant la touche Entrée.']
});
