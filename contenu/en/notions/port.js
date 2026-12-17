COURS.registre.notion({
  id: 'port', titre: 'Ports', synonymes: ['port number'],
  theme: 'web', niveau: 'débutant', duree: '6 min', avant: ['adresse-ip'],
  resume: 'You’ll know what the number after the colon is for in an address like http://localhost:3000.',
  html: String.raw`
<p>A machine can run several programs that wait for requests: a website, a mail service, a game. The IP address leads to the machine, but which program should get the request? That’s the job of the <b>port</b>, a number from 1 to 65535.</p>
<div class="analogie"><p>The IP address is the address of the building. The port is the door number. Behind each door, a program is waiting.</p></div>
<h2>Reading it in an address</h2>
<pre>http://localhost:3000</pre>
<ul><li><code>http://</code>: the way of talking;</li><li><code>localhost</code>: the machine, here your own;</li><li><code>:3000</code>: the port, after the colon.</li></ul>
<p>We say the program <b>listens</b> on port 3000.</p>
<h2>Why you almost never see it</h2>
<p>Websites use usual ports: <b>80</b> for <code>http://</code> and <b>443</b> for <code>https://</code>. The browser adds them itself. So <code>https://example.com</code> means <code>https://example.com:443</code>.</p>`,
  ateliers: [{
    id: 'reglage', type: 'terminal', systeme: 'linux', titre: 'Which port does this program listen on?',
    consigne: '<p>The settings of a small website are in <code>site/settings.txt</code>. Display the line that gives its port.</p>',
    indice: 'You can read the whole file with <code>cat site/settings.txt</code>, or search for the word with <code>grep port site/settings.txt</code>.',
    fichiers: { 'site/settings.txt': 'name = My little site\nport = 8080\nlanguage = en\n' }, solution: ['grep port site/settings.txt'], attendu: [{ affiche: 'port = 8080' }], bravo: 'On this machine, the site would open at http://localhost:8080.'
  }],
  pieges: String.raw`<ul><li><b>A port that’s already taken.</b> Two programs normally can’t listen on the same port. The second one shows an error like <code>EADDRINUSE</code>, “address already in use”.</li>
<li><b>Forgetting the port.</b> If a site listens on port 3000, <code>http://localhost</code> alone knocks on door 80 and finds nobody.</li></ul>`,
  questions: [
    { id: 'lire', q: 'In <code>http://localhost:8080</code>, what is the port?', choix: ['<code>localhost</code>', '<code>8080</code>', '<code>http</code>'], bonne: 1, explication: 'The port is the number after the colon.' },
    { id: 'https', q: 'Which port does <code>https://</code> use if none is given?', choix: ['80', '443', '3000'], bonne: 1, explication: '443 is the usual port for HTTPS. 80 is the one for HTTP.' },
    { id: 'pris', q: 'Your program says port 3000 is already in use. What can you do?', choix: ['Buy another computer', 'Stop the other program, or choose another port', 'Change the IP address'], bonne: 1, explication: 'A door can only serve one program at a time. Often, an old copy of the same program is still running.' }
  ],
  retenir: ['The IP address leads to the machine, the port to the right program.', 'The port is written after the colon.', '80 for HTTP and 443 for HTTPS are added automatically.']
});
