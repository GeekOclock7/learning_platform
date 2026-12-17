COURS.registre.notion({
  id: 'sauvegarde', titre: 'Backing up and restoring', synonymes: ['backup', 'restore', 'rotation'],
  theme: 'exploitation', niveau: 'débutant', duree: '8 min', avant: ['modifier-fichiers'],
  resume: 'You’ll be able to make copies that will truly save you on the day you need them.',
  html: String.raw`
<p>A disk fails, a file is erased, a computer is stolen. The question isn’t whether it will happen, but when. A <b>backup</b> is a copy that lets you start again.</p>
<h2>The 3-2-1 rule</h2>
<ul><li><b>3</b> copies of the data, the original included;</li><li>on <b>2</b> different media, for example the computer and an external drive;</li><li>with <b>1</b> somewhere else, at a relative’s place or online.</li></ul>
<div class="analogie"><p>Keeping a spare of your keys… inside the house doesn’t help when the door is locked. A copy on the same disk is the same thing.</p></div>
<h2>Keep several dates</h2>
<p>If a file was damaged on Tuesday and you notice on Friday, Thursday’s copy is damaged too. So you keep several dates: one per day for the last two weeks, then one per week, then one per month. This is <b>rotation</b>.</p>
<h2>Try restoring</h2>
<p>A backup you’ve never tried is a hope, not a safeguard. <b>Restoring</b> means putting a copy back in place. Do it once, on a test file, before you need it.</p>
<h2>Not everything needs to be copied</h2>
<p>A program can be reinstalled. Your photos, your texts and your data can’t. Start with what can’t be recreated.</p>`,
  ateliers: [{ id: 'restaurer', type: 'terminal', systeme: 'linux', titre: 'Find the right version', consigne: '<p><code>recipes.txt</code> is damaged. Look in <code>backups</code> for the <b>most recent copy that is still good</b>, meaning the one that contains all three recipes, then put it in place of the damaged file.</p>',
    indice: 'Read each copy with <code>cat backups/monday/recipes.txt</code>, then Tuesday and Wednesday. Then copy the good one: <code>cp backups/tuesday/recipes.txt recipes.txt</code>.',
    fichiers: { 'recipes.txt': '@@##\n', 'backups/monday/recipes.txt': 'Soup\nPie\n', 'backups/tuesday/recipes.txt': 'Soup\nPie\nPancakes\n', 'backups/wednesday/recipes.txt': '@@##\n' },
    solution: ['cat backups/wednesday/recipes.txt', 'cat backups/tuesday/recipes.txt', 'cp backups/tuesday/recipes.txt recipes.txt'], attendu: [{ contient: ['recipes.txt', 'Soup\nPie\nPancakes'] }], bravo: 'Wednesday’s copy was already damaged: keeping several dates saved you.' }],
  pieges: String.raw`<ul><li><b>Syncing is not a backup.</b> If you erase a file in a synced folder, it disappears everywhere. Some services keep a trash bin, for a limited time.</li>
<li><b>A backup that fails silently.</b> Regularly check the date of the last copy, or get an alert.</li></ul>`,
  questions: [
    { id: 'meme', q: 'A copy on the same disk as the original protects you from a disk failure.', vf: false, explication: 'Both would be lost together.' },
    { id: 'essai', q: 'How do you know if a backup is good?', choix: ['It exists', 'You managed to restore it', 'It’s recent'], bonne: 1, explication: 'A copy can exist and still be incomplete or unreadable.' },
    { id: 'dates', q: 'Why keep several dates?', choix: ['To fill the disk', 'Because you sometimes discover the problem later', 'To go faster'], bonne: 1, explication: 'Yesterday’s copy may already contain the error.' }
  ],
  retenir: ['3 copies, 2 media, 1 somewhere else.', 'Keep several dates.', 'Try restoring before you need to.']
});
