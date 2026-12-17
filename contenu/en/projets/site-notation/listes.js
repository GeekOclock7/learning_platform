COURS.registre.chapitre({
  id: 'listes', projet: 'site-notation', titre: 'Lists and the gaming journal',
  resume: 'You’ll be able to put a game in a list, share it, and protect each person’s answers.',
  notions: ['relier-tables', 'jeton-signe', 'dates-fuseaux', 'donnees-personnelles'],
  exemples: {
    'relier-tables': { section: 'a-key-made-of-three-columns', texte: 'a duplicate the database makes impossible.' },
    'jeton-signe': { section: 'sharing-with-a-link', texte: 'the other solution: a random number kept in the database.' },
    'dates-fuseaux': { section: 'an-end-date', texte: 'a February 31 refused.' },
    'donnees-personnelles': { section: 'not-revealing-an-answer', texte: 'an average hidden while it comes from too few people.' }
  },
  html: String.raw`
<h2>One game, one status</h2>
<p>Each member has four status lists: “To play”, “Playing”, “Finished”, “Abandoned”. A game is in only <b>one</b> of them at a time. A fifth one, “Favorites”, is independent.</p>
<p>So when you put a game in “Finished”, it must leave the other three. Here is the real function:</p>
<pre>export function listsToClear(list: UserList): StatusList[] {
  return isStatusList(list) ? STATUS_LISTS.filter((l) =&gt; l !== list) : [];
}</pre>
<p>“If it’s a status list, return all the others; otherwise, nothing.” Favorites don’t empty any list.</p>
<h2>A key made of three columns</h2>
<p>The lists table has no number per row. Its primary key combines <b>three</b> columns: the member, the list and the game. So the database refuses the same game twice in the same person’s same list. This is called a <b>composite key</b>.</p>
<h2>Sharing with a link</h2>
<p>A member can share a list. The site creates a link with a random series of characters, long enough to be impossible to guess. Only people who have the link see the list.</p>
<p>This number is kept in the database instead of being signed. The advantage: stopping the sharing erases the number, and the link no longer leads anywhere.</p>
<h2>An end date</h2>
<p>In “Finished”, you can note a date, a duration and a platform. The site refuses an impossible date, like February 31, or a date in the future. These answers feed the yearly summary: games finished per month, favorite genres.</p>
<h2>Not revealing an answer</h2>
<p>A game’s page shows the average time to finish it. But if only one person answered, the “average” is <b>their</b> answer. So the site waits for at least three answers.</p>
<p>It’s a useful rule everywhere: a number calculated from too few people can reveal someone.</p>
<h2>Voting for the next review</h2>
<p>Each member has three votes for the games to review. The ranking counts the votes, then, in a tie, gives priority to the game proposed the longest time ago. Without this second rule, the order could change on every visit.</p>`,
  ateliers: [
    { id: 'ranger', type: 'javascript', titre: 'One status at a time', consigne: '<p>Simplified version for the course. <code>putIn</code> must remove the game from the other status lists before adding it to the right one.</p>', indice: 'Inside the loop, keep the other games: <code>lists[name] = lists[name].filter(g =&gt; g !== game);</code>. Then add the game with <code>push</code>.', depart: 'const lists = { toPlay: ["Little Lighthouse"], playing: [], finished: [] };\n\nfunction putIn(game, list) {\n  for (const name of Object.keys(lists)) {\n    // Remove the game from this list\n  }\n  lists[list].push(game);\n}\n\nputIn("Little Lighthouse", "playing");\nconsole.log(lists);', solution: 'const lists = { toPlay: ["Little Lighthouse"], playing: [], finished: [] };\n\nfunction putIn(game, list) {\n  for (const name of Object.keys(lists)) {\n    lists[name] = lists[name].filter(g => g !== game);\n  }\n  lists[list].push(game);\n}\n\nputIn("Little Lighthouse", "playing");\nconsole.log(lists);', attendu: { tests: [{ expression: 'lists.toPlay.length', vaut: 0, message: 'The game should have left “To play”.' }, { expression: 'lists.playing.join()', vaut: 'Little Lighthouse', message: 'The game should be in “Playing”, only once.' }, { expression: '(() => { putIn("Little Lighthouse", "finished"); putIn("Little Lighthouse", "finished"); return lists.finished.length; })()', vaut: 1, message: 'Putting the same game twice must not create a duplicate.' }] } }
  ],
  questions: [
    { id: 'deux', q: 'What does the site do when a game moves to “Finished”?', choix: ['It also keeps it in “Playing”', 'It removes it from the other status lists', 'It deletes it'], bonne: 1, explication: 'A game has only one status at a time.' },
    { id: 'lien', q: 'How do you cancel a sharing link?', choix: ['Its number is erased from the database', 'You wait a year', 'You change your username'], bonne: 0, explication: 'The link then no longer matches anything.' },
    { id: 'trois', q: 'Why wait for three answers before showing an average?', choix: ['To avoid revealing one person’s answer', 'To fill the page', 'Because the calculation is hard'], bonne: 0, explication: 'With a single answer, the average is that answer.' }
  ]
});
