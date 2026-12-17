COURS.registre.notion({
  id: 'disque-montage', titre: 'Disks and mount points', synonymes: ['mount point', 'mount', 'df', 'usb drive', 'disk full'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '8 min', avant: ['chemin', 'materiel', 'tube-redirection'],
  resume: 'You’ll know where a USB drive appears on Linux, and be able to check how much space is left.',
  html: String.raw`
<p>On Windows, each disk has a letter: <code>C:</code>, <code>E:</code>. Linux has no letters. Everything starts from a single folder, the root <code>/</code>, and a disk appears <b>inside a folder</b>.</p>
<h2>Mounting a disk</h2>
<p>Connecting a disk to a folder is called <b>mounting</b> it. That folder is its <b>mount point</b>, for example <code>/mnt/usb</code>. You <b>unmount</b> it before unplugging it, so the last writes are finished.</p>
<div class="analogie"><p>The mount point is a door in a hallway. When the drive is plugged in, the door opens onto another room. Otherwise, it opens onto a plain closet.</p></div>
<h2>The closet trap</h2>
<p>If the drive is unplugged, the folder <code>/mnt/usb</code> <b>still exists</b>. But it’s empty, and it lives on the main disk. A script copying files there will see no error: it will fill the wrong disk. So a good script checks that the drive is really mounted.</p>
<h2>Checking the space left</h2>
<pre>df -h</pre>
<p><code>df</code> lists the disks and how full they are; <code>-h</code> shows readable sizes, in MB or GB. A full disk causes strange failures: nothing can be written to the database, or even to the log.</p>
<h2>What should you delete?</h2>
<p>First, what <b>recreates itself</b>: old logs, temporary files, installation copies. Never the database, nor a file whose role you don’t know.</p>`,
  ateliers: [
    { id: 'place', type: 'terminal', systeme: 'linux', titre: 'Make some space', consigne: '<p>The disk is almost full. Check it, then delete <code>temporary/install.zip</code>, an old installation copy. Keep the <code>photos</code> folder.</p>', indice: '<code>df -h</code>, then <code>rm temporary/install.zip</code>, then <code>df -h</code> again to check.', fichiers: { 'photos/summer.jpg': 'image\n', 'temporary/install.zip': 'archive\n' }, machine: { disque: { base: 40, fichiers: { 'temporary/install.zip': 45, 'photos/summer.jpg': 10 } }, services: {  } }, solution: ['df -h', 'ls -l temporary', 'rm temporary/install.zip', 'df -h'], attendu: [{ absent: 'temporary/install.zip' }, { existe: 'photos/summer.jpg' }, { disque: 60 }], bravo: 'Checking before and after: you know the space really came back.' }
  ],
  pieges: String.raw`<ul><li><b>Keeping the backup on the same disk.</b> If the disk dies, both are gone.</li>
<li><b>Waiting until it’s full.</b> Warn someone at 90%. At 100%, it’s too late for the program to write its message.</li></ul>`,
  questions: [
    { id: 'lettre', q: 'On Linux, where does a USB drive appear?', choix: ['Under the letter E:', 'In a folder', 'On the desktop, always'], bonne: 1, explication: 'That folder is its mount point.' },
    { id: 'debranche', q: 'The drive is unplugged and a script writes to <code>/mnt/usb</code>. What happens?', choix: ['An error always appears', 'The drive gets the files later', 'The files go to the main disk'], bonne: 2, explication: 'The folder still exists. You have to check the mount.' },
    { id: 'plein', q: 'Which command shows the space left?', choix: ['<code>df -h</code>', '<code>ls</code>', '<code>pwd</code>'], bonne: 0, explication: 'Look at the column with the percentage used.' }
  ],
  retenir: ['On Linux, a disk appears in a folder: its mount point.', 'Check that the drive is mounted before writing to it.', '<code>df -h</code> shows the space left.']
});
