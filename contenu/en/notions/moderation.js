COURS.registre.notion({
  id: 'moderation', titre: 'Moderating a community', synonymes: ['moderation', 'report', 'spam', 'suspension'],
  theme: 'communaute', niveau: 'intermédiaire', duree: '7 min', avant: ['authentification', 'validation'],
  resume: 'You’ll be able to organize the response to abuse without punishing too fast.',
  html: String.raw`
<p>As soon as visitors can write, someone will end up abusing it: ads, insults, fake accounts. <b>Moderating</b> means keeping the place pleasant without stopping others from speaking.</p>
<h2>Five steps</h2>
<ol><li><b>Prevent</b>: written rules, a confirmed address, a limited pace;</li><li><b>report</b>: a simple button, with a reason;</li><li><b>spot</b>: the program notes clues, like the same text posted by several accounts;</li><li><b>decide</b>: a person looks, then acts;</li><li><b>record</b>: a log keeps the decision and its reason.</li></ol>
<div class="analogie"><p>In a concert hall, a guard notices odd behavior and tells the manager. They don’t throw someone out on a mere impression.</p></div>
<h2>A clue isn’t proof</h2>
<p>Ten sign-ups on the same evening may be an attack. Or a whole class discovering the site. The program sorts, the human decides.</p>
<h2>Graduated responses</h2>
<p>Hiding a message, limiting an account, suspending it, deleting it: choose the lightest response that solves the problem. A suspension also closes open logins, otherwise the person carries on as before.</p>
<h2>Explaining</h2>
<p>Tell the person what was removed and why, and how to contest it. Mistakes happen: a suspension can be undone, a deletion can’t.</p>`,
  ateliers: [
    { id: 'trier', type: 'javascript', titre: 'The reports to look at first', consigne: '<p>Complete <code>toReview</code>: return the <b>titles</b> of the messages reported <b>at least twice</b>. The program sorts, it deletes nothing.</p>', indice: '<code>return messages.filter(m =&gt; m.reports &gt;= 2).map(m =&gt; m.title);</code>', depart: 'const messages = [\n  { title: "My opinion", reports: 0 },\n  { title: "Win everything", reports: 4 },\n  { title: "Question", reports: 1 }\n];\n\nfunction toReview(messages) {\n  return [];\n}\n\nconsole.log(toReview(messages));', solution: 'const messages = [\n  { title: "My opinion", reports: 0 },\n  { title: "Win everything", reports: 4 },\n  { title: "Question", reports: 1 }\n];\n\nfunction toReview(messages) {\n  return messages.filter(m => m.reports >= 2).map(m => m.title);\n}\n\nconsole.log(toReview(messages));', attendu: { tests: [{ expression: 'toReview(messages).join()', vaut: 'Win everything', message: 'Only “Win everything” has at least 2 reports.' }, { expression: 'toReview([{ title: "x", reports: 2 }]).length', vaut: 1, message: 'Two reports are enough.' }, { expression: 'messages.length', vaut: 3, message: 'No message should be deleted.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Letting a machine punish on its own.</b> It will get innocent people wrong, and nobody will notice.</li>
<li><b>Deleting without keeping a record.</b> You won’t be able to explain or correct your decision.</li></ul>`,
  questions: [
    { id: 'indice', q: 'An account looks like a fake one. What do you do?', choix: ['Have a person examine it', 'Delete it right away', 'Always ignore it'], bonne: 0, explication: 'It’s a clue, not proof.' },
    { id: 'journal', q: 'What is the moderation log for?', choix: ['Advertising', 'Finding out who decided what, and why', 'Counting visits'], bonne: 1, explication: 'It lets you explain and correct.' },
    { id: 'sessions', q: 'Suspending an account must close its open logins.', vf: true, explication: 'Otherwise, the suspension has no immediate effect.' }
  ],
  retenir: ['Prevent, report, spot, decide, record.', 'A program gives clues, a person decides.', 'Choose the lightest response that is enough.']
});
