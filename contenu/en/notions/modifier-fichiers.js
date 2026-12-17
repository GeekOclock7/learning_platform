COURS.registre.notion({
  id: 'modifier-fichiers', titre: 'Create, copy, move, delete', synonymes: ['mkdir', 'cp', 'mv', 'rm', 'touch'],
  theme: 'terminal', niveau: 'beginner', duree: '12 min', avant: ['se-deplacer'],
  resume: 'You will be able to organize files from a terminal, and delete without making mistakes.',
  html: String.raw`
<p>These commands <b>really change</b> your files. They are simple, but they need more care than the previous ones.</p>
<table><tr><th>To…</th><th>Linux</th><th>PowerShell</th></tr>
<tr><td>create a folder</td><td><code>mkdir Photos</code></td><td><code>mkdir Photos</code></td></tr>
<tr><td>create an empty file</td><td><code>touch note.txt</code></td><td><code>New-Item note.txt</code></td></tr>
<tr><td>copy</td><td><code>cp note.txt copy.txt</code></td><td><code>cp note.txt copy.txt</code></td></tr>
<tr><td>move</td><td><code>mv note.txt Archives</code></td><td><code>mv note.txt Archives</code></td></tr>
<tr><td>rename</td><td><code>mv old.txt new.txt</code></td><td><code>mv old.txt new.txt</code></td></tr>
<tr><td>delete a file</td><td><code>rm note.txt</code></td><td><code>rm note.txt</code></td></tr>
<tr><td>delete a folder with things in it</td><td><code>rm -r Archives</code></td><td><code>rm Archives -Recurse</code></td></tr></table>
<p>The order is always the same: <b>first the source, then the destination</b>. Renaming is moving to another name: that is why <code>mv</code> does both.</p>
<p>The names again come from English: <i>make directory</i> (create a folder), <i>copy</i>, <i>move</i>, <i>remove</i>.</p>
<div class="analogie"><p>Copying is photocopying a sheet: the original stays. Moving is putting the sheet in another drawer: there is still only one. Deleting in a terminal is putting it through a shredder, not dropping it in the trash can.</p></div>
<h2>Several files at once</h2>
<p>The star <code>*</code> stands for any string of characters. <code>*.jpg</code> means “all the names that end in <code>.jpg</code>”. So <code>cp *.jpg Photos</code> copies all those images into <code>Photos</code>.</p>
<div class="attention"><p><code>rm</code> does not use the trash can. Before deleting with a star, type the same thing with <code>ls</code>: <code>ls *.jpg</code> shows exactly what <code>rm *.jpg</code> would delete.</p></div>`,
  ateliers: [
    { id: 'ranger', type: 'terminal', systeme: 'linux', titre: 'Sort out photos',
      consigne: '<p>Create a folder <code>Photos</code>, then move all the <code>.jpg</code> files into it. The file <code>list.txt</code> must stay where it is.</p>',
      indice: '<code>mkdir</code> creates the folder. Then <code>mv *.jpg Photos</code> moves every name that ends in <code>.jpg</code> in one go.',
      fichiers: { 'sea.jpg': 'image', 'mountain.jpg': 'image', 'list.txt': 'bread\n' }, solution: ['mkdir Photos', 'mv *.jpg Photos'],
      attendu: [{ existe: 'Photos/sea.jpg' }, { existe: 'Photos/mountain.jpg' }, { absent: 'sea.jpg' }, { absent: 'mountain.jpg' }, { existe: 'list.txt' }] },
    { id: 'copie', type: 'terminal', systeme: 'powershell', titre: 'Copy before changing, in PowerShell',
      consigne: '<p>Before touching a setting, you keep a copy. Copy <code>settings.txt</code> under the name <code>settings-copy.txt</code>.</p>',
      indice: '<code>cp</code>, then the source name, then the name of the copy.',
      fichiers: { 'settings.txt': 'volume = 5\n' }, solution: ['cp settings.txt settings-copy.txt'], attendu: [{ contient: ['settings-copy.txt', 'volume = 5'] }, { existe: 'settings.txt' }], bravo: 'If you make a mistake, you will be able to go back.' }
  ],
  pieges: String.raw`<ul><li><b>Overwriting by accident.</b> On Linux, if the destination already exists, <code>cp</code> and <code>mv</code> replace it without warning.</li>
<li><b>A misplaced space.</b> <code>rm * .jpg</code>, with a space, asks to delete <i>everything</i>, then a file named <code>.jpg</code>.</li>
<li><b>Copying a folder.</b> On Linux, you need the <code>-r</code> option: <code>cp -r Photos Copy</code>.</li></ul>`,
  questions: [
    { id: 'renommer', q: 'How do you rename <code>a.txt</code> to <code>b.txt</code>?', choix: ['<code>mv a.txt b.txt</code>', '<code>mv b.txt a.txt</code>', '<code>cp a.txt b.txt</code>'], bonne: 0, explication: 'The source first, the destination next. <code>cp</code> would also leave the old file.' },
    { id: 'corbeille', q: 'A file deleted with <code>rm</code> ends up in the trash can.', vf: false, explication: 'It is erased right away. Only a backup lets you get it back for sure.' },
    { id: 'verifier', q: 'You want to run <code>rm *.txt</code>. What is the right reflex?', choix: ['Close your eyes and press Enter', 'First type <code>ls *.txt</code> to see what would be deleted', 'Add a second star'], bonne: 1, explication: '<code>ls</code> changes nothing and shows exactly which names are concerned.' },
    { id: 'original', q: 'After <code>cp photo.jpg Archives</code>, how many copies are there?', choix: ['One', 'Two', 'None'], bonne: 1, explication: 'Copying keeps the original and creates a second copy in <code>Archives</code>.' }
  ],
  retenir: ['First the source, then the destination.', '<code>rm</code> deletes with no trash can: check first with <code>ls</code>.', 'Keep a copy before changing something important.']
});
