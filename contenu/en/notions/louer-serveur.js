COURS.registre.notion({
  id: 'louer-serveur', titre: 'Renting and preparing a server', synonymes: ['vps', 'hosting', 'rented server', 'fail2ban', 'ubuntu'],
  theme: 'exploitation', niveau: 'avancé', duree: '9 min', avant: ['ssh', 'service', 'pare-feu', 'droits-linux'],
  resume: 'You’ll know what a rented server is and in which order to protect it.',
  html: String.raw`
<p>A site must respond day and night. Instead of leaving a computer on at home, you can rent one in a <b>data center</b>, a building made for this.</p>
<h2>A share of a machine</h2>
<p>A <b>VPS</b>, or virtual private server, is a share of a large computer. It behaves like a whole machine: its own system, its files, its address. You control it over SSH.</p>
<div class="analogie"><p>An apartment in a building: the walls are shared, but you have your own door and keys. And closing the windows is up to you.</p></div>
<h2>The first hours</h2>
<p>A machine visible on the Internet very quickly gets automated login attempts. Before putting a site on it:</p>
<ol><li>install the updates, and turn on the security ones;</li><li>create an SSH <b>key pair</b>, and copy the public key to the server;</li><li><b>check</b> that logging in with the key works, in a second window;</li><li>only then, forbid logging in with a password;</li><li>set up the firewall: allow SSH <b>before</b> turning it on;</li><li>create an ordinary account to run the site.</li></ol>
<p>The order matters. Closing the old door before trying the new one would leave you outside.</p>
<h2>Two useful helpers</h2>
<p><b>fail2ban</b> blocks an address for a while when it fails too many logins. And systemd can restrict a service: <code>ProtectSystem=strict</code> keeps it from writing to the system, and <code>NoNewPrivileges=true</code> from gaining rights.</p>
<h2>What is still up to you</h2>
<p>The company takes care of the hardware. Updates, backups and monitoring are your job, unless the contract says otherwise.</p>`,
  ateliers: [
    { id: 'journal', type: 'terminal', systeme: 'linux', titre: 'Who is trying to get in?', consigne: '<p>The file <code>logins.log</code> keeps the login attempts. Store only the lines containing <b>refused</b> in <code>suspects.txt</code>, then display that file.</p>', indice: '<code>grep refused logins.log &gt; suspects.txt</code>, then <code>cat suspects.txt</code>.', fichiers: { 'logins.log': '03:12 admin refused\n03:12 root refused\n08:30 emma accepted\n03:13 test refused\n' }, solution: ['cat logins.log', 'grep refused logins.log > suspects.txt', 'cat suspects.txt'], attendu: [{ contient: ['suspects.txt', '03:12 admin refused\n03:12 root refused\n03:13 test refused'] }, { affiche: '03:13 test refused' }], bravo: 'Three attempts in two minutes, in the middle of the night: it’s a robot. fail2ban does this sorting by itself.' }
  ],
  pieges: String.raw`<ul><li><b>Running the site as administrator.</b> A flaw in the site would then give away the whole machine.</li>
<li><b>Believing the provider backs up everything.</b> Check the contract, and keep a copy somewhere else.</li></ul>`,
  questions: [
    { id: 'vps', q: 'What is a VPS?', choix: ['A share of a large computer, rented and controlled remotely', 'A domain name', 'A drawing program'], bonne: 0, explication: 'It behaves like a whole machine.' },
    { id: 'ordre', q: 'When do you turn off password login?', choix: ['Right away', 'Never', 'After trying the key login'], bonne: 2, explication: 'Otherwise, you may be left outside.' },
    { id: 'compte', q: 'Why an ordinary account for the site?', choix: ['It’s faster', 'If the site is hacked, the damage is limited', 'Linux requires it'], bonne: 1, explication: 'It can’t change the whole system.' }
  ],
  retenir: ['A VPS is a rented machine that you protect yourself.', 'Try the new door before closing the old one.', 'The site runs under an account with limited rights.']
});
