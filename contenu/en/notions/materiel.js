COURS.registre.notion({
  id: 'materiel', titre: 'What is inside a computer', synonymes: ['hardware', 'processor', 'CPU', 'RAM', 'compiled'],
  theme: 'debuter', niveau: 'débutant', duree: '8 min', avant: ['programme'],
  resume: 'You’ll be able to name the parts of a computer and say which one slows a program down.',
  html: String.raw`
<p>A phone, a PC and the computer that hosts a website have the same parts. Only size and speed change.</p>
<table><tr><th>Part</th><th>What it does</th></tr><tr><td>Processor</td><td>runs instructions one by one, very fast</td></tr><tr><td>Memory (RAM)</td><td>holds what is in use right now; it is emptied at shutdown</td></tr><tr><td>Disk</td><td>keeps files, even when off; it is much slower than memory</td></tr><tr><td>Power supply</td><td>gives steady power to every part</td></tr></table>
<div class="analogie"><p>In a kitchen, the processor is the cook, memory is the countertop, and the disk is the pantry. If the countertop is too small, the cook keeps walking back and forth.</p></div>
<h2>Several cores</h2>
<p>A processor often has several <b>cores</b>. Each one can work at the same time as the others, like several cooks. A program only benefits if it is written to share the work.</p>
<h2>Two families of processors</h2>
<p>PCs mostly use the <b>x86</b> family. Phones and small computers often use the <b>ARM</b> family, which needs less power. They don’t understand the same instructions.</p>
<p>A program already translated for a processor is called <b>compiled</b>, or <b>native</b>. It only works on the family it was made for. Other programs stay as text. A piece of software translates them when they start, so the same text works on both families. That’s the case of JavaScript, which you’ll see later.</p>
<h2>Not all disks are equal</h2>
<p>An <b>SSD</b> is fast and sturdy. A <b>memory card</b> is fine for photos, but it is slow and wears out if you write to it nonstop. If the power goes out during a write, a file may be left half written.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Mixing up memory and disk.</b> “8 GB of memory” and “500 GB of disk” are not about the same thing.</li>
<li><b>Ignoring the power supply.</b> Weak power causes freezes and damaged files, with no clear message.</li></ul>`,
  questions: [
    { id: 'vive', q: 'Where is a text you are writing, before you save it?', choix: ['In memory', 'On the disk', 'In the processor'], bonne: 0, explication: 'That is why it is lost if the computer turns off.' },
    { id: 'natif', q: 'A program compiled for a PC won’t start on a small ARM computer. Why?', choix: ['It is too big', 'The two processors don’t understand the same instructions', 'A screen is missing'], bonne: 1, explication: 'You need the version compiled for that processor family.' },
    { id: 'courant', q: 'A power cut can damage a file that is being written.', vf: true, explication: 'It may be left half written. That is one reason backups matter.' }
  ],
  retenir: ['The processor computes, memory holds current work, the disk keeps files.', 'Memory is fast and gets emptied; the disk is slower and lasts.', 'A compiled program depends on the processor family.']
});
