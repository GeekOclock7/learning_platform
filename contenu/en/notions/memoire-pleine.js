COURS.registre.notion({
  id: 'memoire-pleine', titre: 'When memory overflows', synonymes: ['swap', 'memory leak', 'out of memory', 'kernel', 'memory limit'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '8 min', avant: ['materiel', 'service'],
  resume: 'You’ll be able to recognize a memory leak and understand why a machine suddenly becomes very slow.',
  html: String.raw`
<p>Every program takes up memory. What happens when there is none left?</p>
<h2>The overflow: swap</h2>
<p>The system moves what is least used to the disk. This space is called <b>swap</b>. Everything keeps going, but the disk is much slower. If the system spends its time swapping, the machine seems frozen. On Linux, <code>free -m</code> shows the memory and swap in use, and <code>uptime</code> says how long the machine has been on.</p>
<div class="analogie"><p>Your desk is full. You put some folders in the basement. You have space, but every search means a trip down the stairs and back.</p></div>
<h2>The last resort</h2>
<p>If there is truly nothing left, the <b>kernel</b> picks a program and stops it. The kernel is the heart of the system: it shares the hardware among programs. The log then says <i>out of memory</i>.</p>
<h2>The memory leak</h2>
<p>A well-written program gives back the memory it no longer needs. If it keeps everything, forever, that’s a <b>leak</b>. It has a signature: memory goes up without coming down, and the crash comes back at <b>regular intervals</b>.</p>
<pre>const seen = [];
function receive(page) {
  seen.push(page);   // never emptied: the list grows forever
}</pre>
<p>The fix: set a maximum size and remove the oldest.</p>
<h2>Limiting the damage</h2>
<p>You can give a service a <b>cap</b>. With systemd, it’s a line in its description, such as <code>MemoryMax=700M</code>. If it overflows, it alone is stopped and then restarted. The rest of the machine carries on.</p>`,
  ateliers: [
    { id: 'boucher', type: 'javascript', titre: 'Plug the leak', consigne: '<p>This list grows forever. Keep only the <b>last 3</b> pages: when there are more, remove the oldest.</p>', indice: 'After <code>push</code>, add <code>if (seen.length &gt; 3) { seen.shift(); }</code>', depart: 'const seen = [];\n\nfunction receive(page) {\n  seen.push(page);\n}\n\nfor (let i = 1; i <= 10; i++) { receive("page " + i); }\nconsole.log(seen);', solution: 'const seen = [];\n\nfunction receive(page) {\n  seen.push(page);\n  if (seen.length > 3) { seen.shift(); }\n}\n\nfor (let i = 1; i <= 10; i++) { receive("page " + i); }\nconsole.log(seen);', attendu: { tests: [{ expression: 'seen.length', vaut: 3, message: 'The list should keep 3 pages.' }, { expression: 'seen[seen.length - 1]', vaut: 'page 10', message: 'The most recent page must be kept.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Restarting every night and forgetting the cause.</b> It’s a useful bandage, but the leak is still there.</li>
<li><b>Adding swap to fix slowness.</b> It prevents the crash, not the slowness.</li></ul>`,
  questions: [
    { id: 'swap', q: 'Why is a machine that uses a lot of swap slow?', choix: ['The processor is off', 'The disk is much slower than memory', 'The network is down'], bonne: 1, explication: 'Every piece of data moved requires a round trip.' },
    { id: 'fuite', q: 'A program stops every two hours, very regularly. What comes to mind?', choix: ['A memory leak', 'A virus', 'A wrong password'], bonne: 0, explication: 'Something fills up at a constant speed.' },
    { id: 'plafond', q: 'What is a memory cap on a service for?', choix: ['Speeding it up', 'Saving disk space', 'Protecting the rest of the machine'], bonne: 2, explication: 'Only the service that overflows is stopped.' }
  ],
  retenir: ['Swap prevents a crash, at the cost of great slowness.', 'A leak: memory goes up and never comes down.', 'A cap protects the rest of the machine.']
});
