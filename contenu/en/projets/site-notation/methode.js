COURS.registre.chapitre({
  id: 'methode', projet: 'site-notation', titre: 'The way of working',
  resume: 'You’ll be able to organize a project so you can change your mind without breaking anything.',
  notions: ['git', 'historique-git', 'script', 'transaction', 'lire-code'],
  exemples: {
    'git': { section: 'what-git-never-sees', texte: 'an exception for the settings template.' },
    'historique-git': { section: 'rereading-before-applying', texte: 'removed and added lines, side by side.' },
    'script': { section: 'trying-without-risk', texte: 'a double-click to see a new style on a copy.' },
    'transaction': { section: 'correcting-data-and-being-able-to-go-back', texte: 'corrections made all together, or not at all.' },
    'lire-code': { section: 'writing-down-the-why', texte: 'comments that give the reason, not the translation.' }
  },
  html: String.raw`
<h2>What Git never sees</h2>
<pre>.env*
!.env.example
*.db
*.log
*.pem
*.key</pre>
<p>Secret settings, databases, logs and keys stay out of the repository. The line with <code>!</code> makes an exception for the template, which contains no secrets: only a few harmless settings, like the email server’s port, have a default value. Even a <b>private</b> repository follows this rule: it may be shared or become public one day.</p>
<h2>Rereading before applying</h2>
<p>Each change is made on a branch. The largest ones come with a <code>.diff</code> file: the lines removed, the lines added. You reread, ask questions, then accept.</p>
<h2>Writing down the why</h2>
<p>The code’s comments rarely explain what it does: the code already says so. They give the <b>reason</b>. Here is a real one, translated:</p>
<pre>// Kept in the code rather than in the database: it rarely changes and stays versioned.</pre>
<p>Six months later, you know this choice was intended. Without this comment, someone might have “fixed” something that wasn’t a mistake.</p>
<h2>Correcting data, and being able to go back</h2>
<p>A console’s name was written in two ways: “Playstation 3” and “PlayStation 3”. A list of corrections brings them together, once, at startup. Each one is noted in the database and can be <b>undone</b>.</p>
<p>Doubtful cases are listed separately, and never corrected automatically. “Nothing is guessed”, says a comment in the project.</p>
<h2>Trying without risk</h2>
<p>To see a new style, a double-click copies the database to a separate folder, in Windows’ local data, and starts the site on another port. You can break everything: the real data isn’t there, and nothing is online.</p>
<h2>What you can borrow</h2>
<ul><li>Keep the rules apart from the display, so you can test them alone.</li>
<li>Put checks <b>on the path</b>, not in your memory.</li>
<li>Make each outside service optional.</li>
<li>Prepare the way back before leaving.</li>
<li>Have a program check your complete list.</li></ul>`,
  ateliers: [],
  questions: [
    { id: 'modele', q: 'What does the line <code>!.env.example</code> do?', choix: ['It keeps the template despite the previous rule', 'It deletes the template', 'It encrypts it'], bonne: 0, explication: 'The exclamation point makes an exception.' },
    { id: 'pourquoi', q: 'Which comment is the most useful?', choix: ['“Adds 1 to n”', '“We wait 24 hours, because a listing may only be reserved”', '“Code”'], bonne: 1, explication: 'It gives the reason, which the code can’t say.' },
    { id: 'annuler', q: 'This site’s data corrections can be undone.', vf: true, explication: 'Each one is noted in the database.' }
  ]
});
